import { NextRequest, NextResponse } from "next/server";
import { type Answers, answerLabels, recommend, validateAnswers } from "@/lib/finder";
import { crmBlock, escapeHtml, logEvent, recordInSheet, sendEmail } from "@/lib/leads";
import { MIN_FILL_MS, clientIp, forget, hit, isDuplicate, isSameOrigin, sanitize } from "@/lib/spam";

// AI Opportunity Finder: emails the visitor their result and, only if they ask for it,
// treats them as a consultation lead. The result is shown on screen before any of this,
// without personal details; this route runs only when the visitor chooses to send it.
//
// The recommendation is recomputed here from the answer ids, so the email can't carry text
// a browser made up. Delivery reuses the contact form's pieces: sheet record, owner alert
// (with the CRM block), visitor email, idempotency keys and the same spam limits.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ID_PATTERN = /^[A-Za-z0-9-]{8,64}$/;
const MAX_BODY_BYTES = 12_000;
const limits = { name: 120, businessName: 160, email: 254, phone: 40, notes: 1000 };

// The leads sheet keeps the contact form's business types
const sheetBusinessType: Record<string, string> = {
  "home-service": "Home or trade services (HVAC, plumbing, electrical, roofing, cleaning)",
  "professional-office": "Professional office (accounting, insurance, real estate, property management)",
  appointments: "Appointment-based (health, wellness, beauty, fitness)",
  "retail-food": "Retail, restaurant or food service",
  other: "Something else",
};
const sheetInterest: Record<string, string> = {
  "ai-quick-start": "AI Quick Start",
  "ai-receptionist": "AI Phone Receptionist",
  "customer-automation": "Customer & Sales Automation",
  "process-automation": "Business Process Automation",
};

function reply(body: Record<string, unknown>, status: number) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}
const tooMany = () => reply({ error: "Too many requests. Please try again later, or call or email us directly." }, 429);
const failed = () =>
  reply({ error: "We couldn't send your result just now. Please try again in a few minutes, or call (615) 663-9319 or email hello@wardconsultingco.com." }, 503);

function list(items: string[]) {
  return `<ul style="margin: 8px 0 16px; padding-left: 20px; color: #334155; line-height: 1.6;">${items.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>`;
}

function resultHtml(r: ReturnType<typeof recommend>) {
  const h = (t: string) => `<p style="color: #0f172a; font-weight: 600; margin: 20px 0 4px;">${t}</p>`;
  const p = (t: string) => `<p style="color: #334155; line-height: 1.6; margin: 4px 0;">${escapeHtml(t)}</p>`;
  return [
    h("The problem we'd start with"),
    p(r.problem),
    h(`Opportunity: ${escapeHtml(r.opportunityTitle)}`),
    list(r.howItWorks),
    h("Tools that might be involved"),
    list(r.tools),
    h("What still needs a person"),
    list(r.humanReview),
    h(`Complexity: ${r.complexity}`),
    p(r.complexityWhy),
    r.estimate ? h("Illustrative estimate") + p(r.estimate.text) + (r.estimate.assumptions.length ? list(r.estimate.assumptions) : "") : "",
    p(r.concern),
    h("Suggested first step"),
    p(r.firstStep),
  ].join("");
}

export async function POST(req: NextRequest) {
  let fingerprint = "";
  try {
    if (!isSameOrigin(req.headers)) return reply({ error: "Forbidden" }, 403);
    const text = await req.text();
    if (text.length > MAX_BODY_BYTES) return reply({ error: "Request too large" }, 413);
    let raw: Record<string, unknown>;
    try {
      raw = JSON.parse(text);
    } catch {
      return reply({ error: "Invalid request body" }, 400);
    }
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return reply({ error: "Invalid request body" }, 400);

    // Same bot filters as the contact form; bots get a normal-looking answer
    const quiet = (reason: string) => {
      logEvent("warn", "finder_dropped", { reason });
      return reply({ success: true, confirmationSent: true }, 200);
    };
    if (typeof raw.fax === "string" && raw.fax.trim() !== "") return quiet("honeypot");
    if (typeof raw.startedAt === "number" && Date.now() - raw.startedAt < MIN_FILL_MS) return quiet("submitted too quickly");

    const ip = clientIp(req.headers);
    if (!hit("ipBurst", ip) || !hit("ipDaily", ip)) {
      logEvent("warn", "finder_rate_limited", { scope: "ip" });
      return tooMany();
    }

    const a = (raw.answers || {}) as Record<string, unknown>;
    const answers: Answers = {
      industry: String(a.industry || ""),
      size: String(a.size || ""),
      task: String(a.task || ""),
      hours: String(a.hours || ""),
      software: Array.isArray(a.software) ? a.software.map(String).slice(0, 12) : [],
      obstacle: String(a.obstacle || ""),
      timeline: String(a.timeline || ""),
    };
    const invalid = validateAnswers(answers);
    if (invalid) return reply({ error: "Please go back and check your answers" }, 400);

    const c = (raw.contact || {}) as Record<string, unknown>;
    const contact = {
      name: sanitize(String(c.name || "")),
      businessName: sanitize(String(c.businessName || "")),
      email: sanitize(String(c.email || "")),
      phone: sanitize(String(c.phone || "")),
      notes: sanitize(String(c.notes || ""), true),
    };
    const followUp = raw.followUp === true;
    // Just emailing yourself a copy needs only an email; a follow-up request also needs a name and business
    if (!contact.email) return reply({ error: "Please enter your email address", field: "email" }, 400);
    if (followUp && !contact.name) return reply({ error: "Please add your name so we know who to ask for", field: "name" }, 400);
    if (followUp && !contact.businessName) return reply({ error: "Please add your business name", field: "businessName" }, 400);
    if (!EMAIL_PATTERN.test(contact.email)) return reply({ error: "Please check this email address", field: "email" }, 400);
    for (const [k, max] of Object.entries(limits)) {
      if (contact[k as keyof typeof contact].length > max) return reply({ error: `This is longer than we can accept (${max} characters). Please shorten it`, field: k }, 400);
    }
    const who = contact.businessName || contact.name || contact.email;

    fingerprint = `finder|${contact.email.toLowerCase()}|${answers.task}|${followUp}`;
    if (isDuplicate(fingerprint)) return quiet("duplicate");
    if (!hit("recipientDaily", contact.email.toLowerCase()) || !hit("globalHourly", "all")) {
      forget(fingerprint);
      logEvent("warn", "finder_rate_limited", { scope: "email" });
      return tooMany();
    }

    const id = typeof raw.submissionId === "string" && ID_PATTERN.test(raw.submissionId) ? raw.submissionId : crypto.randomUUID();
    const r = recommend(answers);
    const labels = answerLabels(answers);
    const message =
      `AI Opportunity Finder${followUp ? " (asked for follow-up)" : " (result only, no follow-up requested)"}\n${r.summary}` +
      (contact.notes ? `\nNotes: ${contact.notes}` : "");

    // 1. Sheet record, as for the contact form
    const sheet = await recordInSheet(id, {
      name: contact.name,
      businessName: contact.businessName,
      email: contact.email,
      phone: contact.phone,
      website: "",
      businessType: sheetBusinessType[answers.industry] || "Other",
      serviceInterest: sheetInterest[r.service.id] || "Not Sure — Need Guidance",
      problem: message,
      repeatTask: "",
    });

    // 2. Owner alert, carrying the CRM block
    const s = (v: string) => escapeHtml(v);
    const owner = await sendEmail(
      {
        to: process.env.NOTIFICATION_EMAIL!,
        replyTo: contact.email,
        subject: followUp
          ? `New lead: ${who} (AI Opportunity Finder)`
          : `Finder result sent: ${who} (no follow-up requested)`,
        html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
          ${sheet.ok ? "" : `<p style="background: #fef2f2; color: #991b1b; padding: 12px 16px; border-radius: 8px;">This lead could <strong>not</strong> be added to the Google Sheet. Add it by hand so it isn't lost.</p>`}
          <h2 style="color: #0f172a; margin-bottom: 4px;">AI Opportunity Finder</h2>
          <p style="color: ${followUp ? "#166534" : "#92400e"}; font-weight: 600; margin-top: 0;">
            ${followUp ? "They asked us to follow up about a free consultation." : "They asked for the result only. Don't follow up unless they reach out."}
          </p>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 6px 0; color: #64748b; width: 140px;">Name</td><td style="padding: 6px 0; color: #0f172a; font-weight: 600;">${s(contact.name) || "—"}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;">Business</td><td style="padding: 6px 0; color: #0f172a; font-weight: 600;">${s(contact.businessName) || "—"}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;">Email</td><td style="padding: 6px 0;"><a href="mailto:${s(contact.email)}" style="color: #1d4ed8;">${s(contact.email)}</a></td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;">Phone</td><td style="padding: 6px 0; color: #0f172a;">${s(contact.phone) || "—"}</td></tr>
          </table>
          <p style="color: #64748b; margin: 16px 0 4px;">Their answers</p>
          <p style="color: #0f172a; background: #f8fafc; padding: 16px; border-radius: 8px; border-left: 4px solid #1d4ed8; white-space: pre-wrap; margin-top: 4px;">${s(r.summary)}${contact.notes ? `\n\nNotes: ${s(contact.notes)}` : ""}</p>
          <p style="color: #64748b; margin: 16px 0 0;">What they were shown:</p>
          ${resultHtml(r)}
          <p style="color: #94a3b8; font-size: 12px; margin-top: 24px;">Reference: ${id}</p>
        </div>
        ${crmBlock({
          v: 1,
          source: "opportunity_finder",
          id,
          at: new Date().toISOString(),
          name: contact.name,
          businessName: contact.businessName,
          email: contact.email,
          phone: contact.phone,
          website: "",
          businessType: labels.industry,
          serviceInterest: r.service.name,
          message: contact.notes,
          followUp,
          answers: labels,
          recommendation: { title: r.opportunityTitle, service: r.service.name, complexity: r.complexity, estimate: r.estimate?.text || "" },
        })}`,
      },
      `finder-owner-${id}`,
      { allowFallback: true }
    );

    if (!sheet.ok && !owner.ok) {
      forget(fingerprint);
      logEvent("error", "finder_not_captured", { id, sheet: sheet.reason, owner: owner.reason });
      return failed();
    }

    // 3. The visitor's copy of their result
    const confirmation = await sendEmail(
      {
        to: contact.email,
        replyTo: process.env.NOTIFICATION_EMAIL,
        subject: "Your AI Opportunity Finder result",
        html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
          <h2 style="color: #0f172a;">Here's your result${contact.name ? `, ${s(contact.name)}` : ""}.</h2>
          <p style="color: #475569; line-height: 1.6;">
            This is based only on the answers you gave. It's a starting point for a conversation, not a quote or a promise of results.
          </p>
          ${resultHtml(r)}
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
          <p style="color: #475569; line-height: 1.6;">
            ${followUp ? "Thanks for asking us to follow up. We'll be in touch within one business day." : "We won't follow up unless you ask. If you'd like to talk it through, reply to this email or book a free 15-minute call from our website."}
          </p>
          <p style="color: #0f172a; font-weight: 600; margin-bottom: 4px;">Ward Consulting</p>
          <p style="color: #64748b; margin-top: 0; font-size: 14px;">AI Consulting &amp; Implementation for Small Businesses · Middle Tennessee &amp; Remote · wardconsultingco.com</p>
        </div>
      `,
      },
      `finder-result-${id}`
    );

    logEvent(sheet.ok && owner.ok && confirmation.ok ? "info" : "error", "finder_submitted", {
      id,
      followUp,
      service: r.service.id,
      sheet: sheet.ok ? sheet.note ?? "ok" : sheet.reason,
      owner: owner.ok ? owner.note ?? "ok" : owner.reason,
      confirmation: confirmation.ok ? confirmation.note ?? "ok" : confirmation.reason,
    });
    return reply({ success: true, confirmationSent: confirmation.ok }, 200);
  } catch (err) {
    if (fingerprint) forget(fingerprint);
    logEvent("error", "finder_exception", { error: err instanceof Error ? err.name : "unknown" });
    return failed();
  }
}
