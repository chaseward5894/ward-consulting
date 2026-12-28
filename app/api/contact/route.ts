import { NextRequest, NextResponse } from "next/server";
import {
  type ContactFormData,
  emptyContactForm,
  fieldLimits,
  legacyServiceInterests,
  serviceInterests,
} from "@/lib/contact";
import { crmBlock, escapeHtml, logEvent, recordInSheet, sendEmail } from "@/lib/leads";
import {
  MIN_FILL_MS,
  clientIp,
  forget,
  hit,
  isDuplicate,
  isSameOrigin,
  sanitize,
} from "@/lib/spam";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isHttpUrl(value: string) {
  try {
    const { protocol } = new URL(value);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

// Responses to form submissions must never be cached by a CDN or browser
function reply(body: Record<string, unknown>, status: number) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

// `field` lets the form show the message next to the field it's about
function badRequest(error: string, field?: string) {
  return reply(field ? { error, field } : { error }, 400);
}

function tooManyRequests() {
  return reply({ error: "Too many requests. Please try again later, or call or email us directly." }, 429);
}

// Bots get the same response as a real submission, so they can't tell they were filtered
function silentlyAccept(reason: string) {
  logEvent("warn", "contact_dropped", { reason });
  return reply({ success: true, confirmationSent: true }, 200);
}

const ID_PATTERN = /^[A-Za-z0-9-]{8,64}$/;

const MAX_BODY_BYTES = 20_000;

export async function POST(req: NextRequest) {
  let fingerprint = "";
  try {
    if (!isSameOrigin(req.headers)) {
      return reply({ error: "Forbidden" }, 403);
    }

    const text = await req.text();
    if (text.length > MAX_BODY_BYTES) {
      return reply({ error: "Request too large" }, 413);
    }
    let raw: Record<string, unknown>;
    try {
      raw = JSON.parse(text);
    } catch {
      return badRequest("Invalid request body");
    }
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return badRequest("Invalid request body");
    }

    // Honeypot: a field hidden from people that bots tend to fill in
    if (typeof raw.fax === "string" && raw.fax.trim() !== "") {
      return silentlyAccept("honeypot");
    }
    // Timing: real people take more than a couple of seconds to fill in the form
    if (typeof raw.startedAt === "number" && Date.now() - raw.startedAt < MIN_FILL_MS) {
      return silentlyAccept("submitted too quickly");
    }

    const ip = clientIp(req.headers);
    if (!hit("ipBurst", ip) || !hit("ipDaily", ip)) {
      logEvent("warn", "contact_rate_limited", { scope: "ip" });
      return tooManyRequests();
    }

    // Keep only known fields, as sanitized strings
    const body = { ...emptyContactForm };
    for (const key of Object.keys(emptyContactForm) as (keyof ContactFormData)[]) {
      const value = raw[key];
      body[key] = typeof value === "string" ? sanitize(value, key === "problem" || key === "repeatTask") : "";
    }

    // Business type is optional; older copies of the form may still send one
    const { name, businessName, email, problem } = body;
    const missing = (["problem", "name", "businessName", "email"] as const).find((k) => !body[k]);
    if (!name || !businessName || !email || !problem) {
      return badRequest("Please fill in this field", missing);
    }
    if (!EMAIL_PATTERN.test(email)) {
      return badRequest("Please check this email address", "email");
    }
    for (const key of Object.keys(fieldLimits) as (keyof ContactFormData)[]) {
      if (body[key].length > fieldLimits[key]) {
        return badRequest(`This is longer than we can accept (${fieldLimits[key]} characters). Please shorten it`, key);
      }
    }
    // "smithelectric.com" is fine: add the https:// the visitor left off
    if (body.website && !/^[a-z][a-z0-9+.-]*:/i.test(body.website)) {
      body.website = `https://${body.website}`;
    }
    // Older cached copies of the form send the previous labels, or none at all
    if (!body.serviceInterest) {
      body.serviceInterest = "Not specified";
    } else if (legacyServiceInterests[body.serviceInterest]) {
      body.serviceInterest = legacyServiceInterests[body.serviceInterest];
    } else if (!(serviceInterests as readonly string[]).includes(body.serviceInterest)) {
      return badRequest("Please pick one of the options", "serviceInterest");
    }

    // Double clicks, retries and replays of an already-accepted submission send nothing new
    fingerprint = `${email.toLowerCase()}|${problem.toLowerCase().replace(/\s+/g, " ")}`;
    if (isDuplicate(fingerprint)) {
      return silentlyAccept("duplicate");
    }
    // Stop the form from being used to flood one inbox, or to send email in bulk
    if (!hit("recipientDaily", email.toLowerCase()) || !hit("globalHourly", "all")) {
      forget(fingerprint);
      logEvent("warn", "contact_rate_limited", { scope: "email" });
      return tooManyRequests();
    }

    // The form sends one id per visit, so a retry of the same inquiry is recognised
    // by the sheet and by Resend even if it reaches a different server instance
    const id =
      typeof raw.submissionId === "string" && ID_PATTERN.test(raw.submissionId)
        ? raw.submissionId
        : crypto.randomUUID();

    const safe = Object.fromEntries(
      Object.entries(body).map(([key, value]) => [key, escapeHtml(value)])
    ) as unknown as ContactFormData;
    const websiteCell =
      body.website && isHttpUrl(body.website)
        ? `<a href="${safe.website}" style="color: #1d4ed8;">${safe.website}</a>`
        : safe.website || "—";

    // 1. Durable record first, so the owner alert can say if it's missing.
    // The sheet script stores a fixed set of columns, so the optional daily task rides along in the problem cell.
    const sheet = await recordInSheet(id, {
      ...body,
      problem: body.repeatTask ? `${body.problem}\n\nTask repeated daily: ${body.repeatTask}` : body.problem,
    });
    const sheetWarning = sheet.ok
      ? ""
      : `<p style="background: #fef2f2; color: #991b1b; padding: 12px 16px; border-radius: 8px; margin: 0 0 20px;">
           This lead could <strong>not</strong> be added to the Google Sheet. Add it by hand so it isn't lost.
         </p>`;

    // 2. Owner alert. This alone is enough to capture the lead if the sheet failed.
    const owner = await sendEmail(
      {
        to: process.env.NOTIFICATION_EMAIL!,
        replyTo: body.email,
        subject: `New lead: ${body.businessName} (${body.serviceInterest})`,
        html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
          ${sheetWarning}
          <h2 style="color: #0f172a; margin-bottom: 4px;">New Consultation Request</h2>
          <p style="color: #64748b; margin-top: 0;">Reply to this email to respond to ${safe.name} directly.</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #64748b; width: 140px;">Help Needed</td><td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${safe.serviceInterest}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Name</td><td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${safe.name}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Business</td><td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${safe.businessName}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Business Type</td><td style="padding: 8px 0; color: #0f172a;">${safe.businessType || "—"}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Email</td><td style="padding: 8px 0;"><a href="mailto:${safe.email}" style="color: #1d4ed8;">${safe.email}</a></td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Phone</td><td style="padding: 8px 0; color: #0f172a;">${safe.phone || "—"}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Website</td><td style="padding: 8px 0;">${websiteCell}</td></tr>
          </table>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
          <p style="color: #64748b; margin-bottom: 4px;">Their business challenge:</p>
          <p style="color: #0f172a; background: #f8fafc; padding: 16px; border-radius: 8px; border-left: 4px solid #1d4ed8; margin-top: 8px; white-space: pre-wrap;">${safe.problem}</p>
          ${
            body.repeatTask
              ? `<p style="color: #64748b; margin-bottom: 4px;">Task their team repeats every day:</p>
          <p style="color: #0f172a; background: #f8fafc; padding: 16px; border-radius: 8px; border-left: 4px solid #1d4ed8; margin-top: 8px; white-space: pre-wrap;">${safe.repeatTask}</p>`
              : ""
          }
          <p style="color: #94a3b8; font-size: 12px; margin-top: 24px;">Reference: ${id}</p>
        </div>
        ${crmBlock({
          v: 1,
          source: "contact_form",
          id,
          at: new Date().toISOString(),
          name: body.name,
          businessName: body.businessName,
          email: body.email,
          phone: body.phone,
          website: body.website,
          businessType: body.businessType,
          serviceInterest: body.serviceInterest,
          message: body.repeatTask ? `${body.problem}\n\nTask repeated daily: ${body.repeatTask}` : body.problem,
          followUp: true,
        })}
      `,
      },
      `lead-owner-${id}`,
      { allowFallback: true }
    );

    if (!sheet.ok && !owner.ok) {
      // Nothing captured the lead. Let the visitor retry (same id, so no duplicates).
      forget(fingerprint);
      logEvent("error", "contact_not_captured", { id, sheet: sheet.reason, owner: owner.reason });
      return reply(
        {
          error:
            "We couldn't submit your request just now. Please try again in a few minutes, or call (615) 663-9319 or email hello@wardconsultingco.com.",
        },
        503
      );
    }

    // 3. Customer confirmation. The lead is already captured, so a failure here
    // is reported to the visitor but doesn't undo the submission.
    const confirmation = await sendEmail(
      {
        to: body.email,
        // The confirmation invites customers to reply, so replies go to the real inbox
        replyTo: process.env.NOTIFICATION_EMAIL,
        subject: "Got it — we'll be in touch soon",
        html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
          <h2 style="color: #0f172a;">Thanks for reaching out, ${safe.name}.</h2>
          <p style="color: #475569; line-height: 1.6;">
            We received your request and will follow up within one business day to set up your free consultation.
          </p>
          <p style="color: #475569; line-height: 1.6;">
            In the meantime, if you have any questions or want to add details, feel free to reply directly to this email.
          </p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
          <p style="color: #0f172a; font-weight: 600; margin-bottom: 4px;">Ward Consulting</p>
          <p style="color: #64748b; margin-top: 0; font-size: 14px;">AI Consulting &amp; Implementation for Small Businesses · Middle Tennessee &amp; Remote</p>
        </div>
      `,
      },
      `lead-confirm-${id}`
    );

    const level = sheet.ok && owner.ok && confirmation.ok ? "info" : "error";
    logEvent(level, "contact_submitted", {
      id,
      service: body.serviceInterest,
      sheet: sheet.ok ? sheet.note ?? "ok" : sheet.reason,
      owner: owner.ok ? owner.note ?? "ok" : owner.reason,
      confirmation: confirmation.ok ? confirmation.note ?? "ok" : confirmation.reason,
    });

    return reply({ success: true, confirmationSent: confirmation.ok }, 200);
  } catch (err) {
    if (fingerprint) forget(fingerprint);
    logEvent("error", "contact_exception", { error: err instanceof Error ? err.name : "unknown" });
    return reply(
      {
        error:
          "We couldn't submit your request just now. Please try again in a few minutes, or call (615) 663-9319 or email hello@wardconsultingco.com.",
      },
      500
    );
  }
}
