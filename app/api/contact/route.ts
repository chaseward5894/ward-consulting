import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import {
  type ContactFormData,
  emptyContactForm,
  fieldLimits,
  serviceInterests,
} from "@/lib/contact";
import {
  MIN_FILL_MS,
  clientIp,
  forget,
  hit,
  isDuplicate,
  isSameOrigin,
  sanitize,
} from "@/lib/spam";

const resend = new Resend(process.env.RESEND_API_KEY);

// Sends from our own domain once it's verified in Resend. Until then Resend rejects it,
// and we fall back to Resend's shared test sender, which can only reach the account owner.
const FROM = "Ward Consulting <hello@wardconsultingco.com>";
const FALLBACK_FROM = "Ward Consulting <onboarding@resend.dev>";

type EmailPayload = Omit<Parameters<typeof resend.emails.send>[0], "from">;

async function sendEmail(payload: EmailPayload) {
  const result = await resend.emails.send({ ...payload, from: FROM } as Parameters<typeof resend.emails.send>[0]);
  const err = result.error as { statusCode?: number; message?: string } | null;
  if (err?.statusCode === 403 && /domain/i.test(err.message ?? "")) {
    return resend.emails.send({ ...payload, from: FALLBACK_FROM } as Parameters<typeof resend.emails.send>[0]);
  }
  return result;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Form values are interpolated into email HTML, so escape them first
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isHttpUrl(value: string) {
  try {
    const { protocol } = new URL(value);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

function badRequest(error: string) {
  return NextResponse.json({ error }, { status: 400 });
}

function tooManyRequests() {
  return NextResponse.json(
    { error: "Too many requests. Please try again later, or call or email us directly." },
    { status: 429 }
  );
}

// Bots get the same response as a real submission, so they can't tell they were filtered
function silentlyAccept(reason: string) {
  console.warn(`Contact form submission dropped: ${reason}`);
  return NextResponse.json({ success: true }, { status: 200 });
}

const MAX_BODY_BYTES = 20_000;

export async function POST(req: NextRequest) {
  let fingerprint = "";
  try {
    if (!isSameOrigin(req.headers)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const text = await req.text();
    if (text.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Request too large" }, { status: 413 });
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
      console.warn("Contact form rate limit hit for IP");
      return tooManyRequests();
    }

    // Keep only known fields, as sanitized strings
    const body = { ...emptyContactForm };
    for (const key of Object.keys(emptyContactForm) as (keyof ContactFormData)[]) {
      const value = raw[key];
      body[key] = typeof value === "string" ? sanitize(value, key === "problem") : "";
    }

    const { name, businessName, email, businessType, problem } = body;
    if (!name || !businessName || !email || !businessType || !problem) {
      return badRequest("Missing required fields");
    }
    if (!EMAIL_PATTERN.test(email)) {
      return badRequest("Invalid email address");
    }
    for (const key of Object.keys(fieldLimits) as (keyof ContactFormData)[]) {
      if (body[key].length > fieldLimits[key]) {
        return badRequest(`Field too long: ${key}`);
      }
    }
    // Older cached copies of the form don't send serviceInterest, so don't reject them
    if (!body.serviceInterest) {
      body.serviceInterest = "Not specified";
    } else if (!(serviceInterests as readonly string[]).includes(body.serviceInterest)) {
      return badRequest("Invalid service selection");
    }

    // Double clicks, retries and replays of an already-accepted submission send nothing new
    fingerprint = `${email.toLowerCase()}|${problem.toLowerCase().replace(/\s+/g, " ")}`;
    if (isDuplicate(fingerprint)) {
      return silentlyAccept("duplicate");
    }
    // Stop the form from being used to flood one inbox, or to send email in bulk
    if (!hit("recipientDaily", email.toLowerCase()) || !hit("globalHourly", "all")) {
      forget(fingerprint);
      console.warn("Contact form email limit hit");
      return tooManyRequests();
    }

    // Log to terminal (always useful for debugging)
    console.log("\n========== NEW CONTACT FORM SUBMISSION ==========");
    console.log(`Name:          ${body.name}`);
    console.log(`Business:      ${body.businessName}`);
    console.log(`Email:         ${body.email}`);
    console.log(`Phone:         ${body.phone || "(not provided)"}`);
    console.log(`Website:       ${body.website || "(not provided)"}`);
    console.log(`Business Type: ${body.businessType}`);
    console.log(`Help Needed:   ${body.serviceInterest}`);
    console.log(`Problem:       ${body.problem}`);
    console.log(`Submitted at:  ${new Date().toISOString()}`);
    console.log("=================================================\n");

    const safe = Object.fromEntries(
      Object.entries(body).map(([key, value]) => [key, escapeHtml(value)])
    ) as unknown as ContactFormData;
    const websiteCell =
      body.website && isHttpUrl(body.website)
        ? `<a href="${safe.website}" style="color: #1d4ed8;">${safe.website}</a>`
        : safe.website || "—";

    // Send notification email to Ward Consulting
    const notification = await sendEmail({
      to: process.env.NOTIFICATION_EMAIL!,
      replyTo: body.email,
      subject: `New lead: ${body.businessName} (${body.serviceInterest})`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
          <h2 style="color: #0f172a; margin-bottom: 4px;">New Consultation Request</h2>
          <p style="color: #64748b; margin-top: 0;">Submitted at ${new Date().toLocaleString("en-US", { timeZone: "America/Chicago" })} (Central)</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #64748b; width: 140px;">Help Needed</td><td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${safe.serviceInterest}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Name</td><td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${safe.name}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Business</td><td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${safe.businessName}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Business Type</td><td style="padding: 8px 0; color: #0f172a;">${safe.businessType}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Email</td><td style="padding: 8px 0;"><a href="mailto:${safe.email}" style="color: #1d4ed8;">${safe.email}</a></td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Phone</td><td style="padding: 8px 0; color: #0f172a;">${safe.phone || "—"}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Website</td><td style="padding: 8px 0;">${websiteCell}</td></tr>
          </table>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
          <p style="color: #64748b; margin-bottom: 4px;">Their business challenge:</p>
          <p style="color: #0f172a; background: #f8fafc; padding: 16px; border-radius: 8px; border-left: 4px solid #1d4ed8; margin-top: 8px; white-space: pre-wrap;">${safe.problem}</p>
        </div>
      `,
    });
    if (notification.error) {
      console.error("Resend notification error:", notification.error);
    }

    // Send confirmation email to the customer
    const confirmation = await sendEmail({
      to: body.email,
      // The confirmation invites customers to reply, so replies go to the real inbox
      replyTo: process.env.NOTIFICATION_EMAIL,
      subject: "Got it — we'll be in touch soon",
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
          <h2 style="color: #0f172a;">Thanks for reaching out, ${safe.name}.</h2>
          <p style="color: #475569; line-height: 1.6;">
            We received your request and will follow up within one business day to schedule your free consultation.
          </p>
          <p style="color: #475569; line-height: 1.6;">
            In the meantime, if you have any questions or want to add details, feel free to reply directly to this email.
          </p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
          <p style="color: #0f172a; font-weight: 600; margin-bottom: 4px;">Ward Consulting</p>
          <p style="color: #64748b; margin-top: 0; font-size: 14px;">AI Consulting &amp; Business Automation · Middle Tennessee &amp; Remote</p>
        </div>
      `,
    });
    if (confirmation.error) {
      console.error("Resend confirmation error:", confirmation.error);
    }

    // Log submission to Google Sheets via Apps Script (GET with URL params to avoid redirect issue).
    // serviceInterest is a new param; the original seven keep their names so the existing script still maps them.
    try {
      const params = new URLSearchParams({
        name: body.name,
        businessName: body.businessName,
        email: body.email,
        phone: body.phone,
        website: body.website,
        businessType: body.businessType,
        problem: body.problem,
        serviceInterest: body.serviceInterest,
      });
      const sheetsRes = await fetch(
        `${process.env.GOOGLE_SHEETS_WEBHOOK_URL}?${params.toString()}`,
        { method: "GET", redirect: "follow" }
      );
      console.log("Sheets response status:", sheetsRes.status);
    } catch (sheetsErr) {
      console.error("Google Sheets error:", sheetsErr);
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    if (fingerprint) forget(fingerprint);
    console.error("Contact form error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
