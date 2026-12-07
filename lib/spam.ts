// Lightweight abuse protection for the contact form — no CAPTCHA.
//
// The counters live in memory, so on Vercel they apply per warm server
// instance rather than globally. That is enough to stop bursts from a single
// source and repeated submissions; the honeypot, timing check and same-origin
// check handle most automated spam regardless of instance.

type Window = { count: number; resetAt: number };

const buckets = new Map<string, Window>();

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

// [key prefix, max hits, window]
export const limits = {
  ipBurst: [5, 10 * MINUTE],
  ipDaily: [20, DAY],
  // Caps how many confirmation emails one address can be sent
  recipientDaily: [3, DAY],
  // Caps total emails this instance will trigger, whatever the source
  globalHourly: [60, HOUR],
} as const satisfies Record<string, readonly [number, number]>;

function sweep(now: number) {
  if (buckets.size < 5000) return;
  for (const [key, w] of buckets) if (w.resetAt <= now) buckets.delete(key);
}

/** Returns true if this hit is allowed, and records it. */
export function hit(kind: keyof typeof limits, id: string, now = Date.now()) {
  const [max, windowMs] = limits[kind];
  const key = `${kind}:${id}`;
  sweep(now);
  const w = buckets.get(key);
  if (!w || w.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (w.count >= max) return false;
  w.count++;
  return true;
}

const recent = new Map<string, number>();
const DUPLICATE_WINDOW = 15 * MINUTE;

/** True if the same submission was already accepted recently (double clicks, retries, replays). */
export function isDuplicate(fingerprint: string, now = Date.now()) {
  for (const [key, at] of recent) if (now - at > DUPLICATE_WINDOW) recent.delete(key);
  if (recent.has(fingerprint)) return true;
  recent.set(fingerprint, now);
  return false;
}

/** Forget a fingerprint so a submission that failed to send can be retried. */
export function forget(fingerprint: string) {
  recent.delete(fingerprint);
}

// Submissions faster than this after the form loaded are almost certainly bots
export const MIN_FILL_MS = 2500;

export function clientIp(headers: Headers) {
  return (
    headers.get("x-real-ip") ||
    headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "unknown"
  );
}

/** Browsers always send Origin on a fetch POST; require it to match this site. */
export function isSameOrigin(headers: Headers) {
  const origin = headers.get("origin");
  const host = headers.get("x-forwarded-host") || headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

// Strip control characters (keeping newlines and tabs in free text)
export function sanitize(value: string, multiline = false) {
  const cleaned = value.replace(multiline ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, multiline ? "" : " ");
  return cleaned.trim();
}
