// Free 15-minute call booking. Set NEXT_PUBLIC_BOOKING_URL (Vercel → Settings →
// Environment Variables) to the public link of a free booking page on the
// business account, e.g. a Google Calendar appointment schedule
// (https://calendar.app.google/...). Until it is set, every "Book a call"
// button is hidden and the contact form stays the only way in.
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

export const bookingUrl = clean(process.env.NEXT_PUBLIC_BOOKING_URL);
