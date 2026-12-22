// Free 15-minute consultation booking: the Google Calendar appointment page on
// the business account (set up 2026-12-21). NEXT_PUBLIC_BOOKING_URL (Vercel →
// Settings → Environment Variables) overrides it; setting that variable to
// "off" hides every booking button, leaving the contact form as the only way in.
//
// Only these hosts are accepted, so a typo or a personal calendar link can't
// slip onto the site. It opens in a new tab as a plain link, so the site's
// Content Security Policy doesn't need to change.
const allowedHosts = ["calendar.app.google", "calendar.google.com", "bookings.zoho.com", "zohobookings.com", "cal.com", "calendly.com"];

function clean(url: string | undefined): string {
  if (!url) return "";
  try {
    const u = new URL(url.trim());
    const ok = u.protocol === "https:" && allowedHosts.some((h) => u.hostname === h || u.hostname.endsWith("." + h));
    return ok ? u.toString() : "";
  } catch {
    return "";
  }
}

const DEFAULT_BOOKING_URL = "https://calendar.app.google/gRVkTfpgE2BK2cu28";
const configured = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();

export const bookingUrl = configured === "off" ? "" : clean(configured || DEFAULT_BOOKING_URL);
