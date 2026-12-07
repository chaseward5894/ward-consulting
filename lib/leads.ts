// Lead delivery for the contact form: the Google Sheet record, the owner alert and
// the customer confirmation. Each step reports whether it actually succeeded, so
// the API never tells a visitor their inquiry arrived when it didn't.

import { Resend } from "resend";
import type { ContactFormData } from "@/lib/contact";

const resend = new Resend(process.env.RESEND_API_KEY);

export const FROM = "Ward Consulting <hello@wardconsultingco.com>";
// Resend's shared sender only delivers to the Resend account owner, so it is
// used for the owner alert alone, if the business domain ever stops verifying.
const FALLBACK_FROM = "Ward Consulting <onboarding@resend.dev>";

export type StepResult = { ok: true; note?: string } | { ok: false; reason: string };

/** Logs one line of JSON with no names, addresses or message text in it. */
export function logEvent(level: "info" | "warn" | "error", event: string, fields: Record<string, unknown> = {}) {
  console[level](JSON.stringify({ event, ...fields }));
}

function redact(text: string) {
  return text.replace(/[^\s@<>()"']+@[^\s@<>()"']+/g, "[email]").slice(0, 200);
}

type SendPayload = Omit<Parameters<typeof resend.emails.send>[0], "from">;

/**
 * Sends one email. The idempotency key makes retries of the same submission
 * return the original send instead of emailing twice. A successful result
 * means Resend accepted the message for delivery, not that it reached an inbox.
 */
export async function sendEmail(
  payload: SendPayload,
  idempotencyKey: string,
  { allowFallback = false } = {}
): Promise<StepResult> {
  const attempt = (from: string, key: string) =>
    resend.emails
      .send({ ...payload, from } as Parameters<typeof resend.emails.send>[0], { idempotencyKey: key })
      .catch((err: unknown) => ({ data: null, error: { name: "network_error", message: String(err), statusCode: 0 } }));

  let result = await attempt(FROM, idempotencyKey);
  let err = result.error as { name?: string; message?: string; statusCode?: number | null } | null;

  if (err && allowFallback && err.statusCode === 403 && /domain/i.test(err.message ?? "")) {
    logEvent("error", "email_domain_rejected", { detail: redact(err.message ?? "") });
    result = await attempt(FALLBACK_FROM, `${idempotencyKey}-fallback`);
    err = result.error as typeof err;
    if (!err) return { ok: true, note: "sent_from_fallback_sender" };
  }

  if (!err) return { ok: true };
  // 409 means this key was already used: the email went out on an earlier attempt
  if (err.statusCode === 409) return { ok: true, note: "already_sent" };
  return { ok: false, reason: `${err.name ?? "error"}:${err.statusCode ?? "?"}:${redact(err.message ?? "")}` };
}

/**
 * Appends the lead to the Google Sheet through the Apps Script web app. The
 * script answers {"success": true} once the row is written; anything else is a
 * failure. The submission id lets the script ignore a retry it already logged.
 */
export async function recordInSheet(id: string, lead: ContactFormData): Promise<StepResult> {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!url) return { ok: false, reason: "webhook_not_configured" };

  const params = new URLSearchParams({
    id,
    name: lead.name,
    businessName: lead.businessName,
    email: lead.email,
    phone: lead.phone,
    website: lead.website,
    businessType: lead.businessType,
    problem: lead.problem,
    serviceInterest: lead.serviceInterest,
  });

  let reason = "";
  for (let tryNumber = 1; tryNumber <= 2; tryNumber++) {
    try {
      const res = await fetch(`${url}?${params.toString()}`, {
        method: "GET",
        redirect: "follow",
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      });
      const text = await res.text();
      let body: { success?: boolean; error?: string } | null = null;
      try {
        body = JSON.parse(text);
      } catch {
        // Apps Script returns an HTML page when the script itself crashes
      }
      if (res.ok && body?.success === true) return { ok: true };
      reason = `http_${res.status}:${body ? redact(body.error ?? "success_false") : "not_json"}`;
      // A script that ran and reported an error won't succeed on a retry
      if (body) break;
    } catch (err) {
      reason = err instanceof Error && err.name === "TimeoutError" ? "timeout" : "network_error";
    }
  }
  return { ok: false, reason };
}
