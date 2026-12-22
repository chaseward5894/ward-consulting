"use client";

import { bookingUrl } from "@/lib/booking";

// "Book a Free 15-Minute AI Consultation" link to the booking page
// (lib/booking.ts). Renders nothing if booking is switched off.
//
// Tracking: a click sends GA4 "booking_click" and a Meta custom event
// "BookingClick" only. It never sends generate_lead or the Pixel's Lead event:
// those fire once, when the contact form succeeds, so a visitor who clicks
// here and also fills in the form is never counted as two leads.
export default function BookCall({ className = "", label = "Book a Free 15-Minute AI Consultation", where }: { className?: string; label?: string; where: string }) {
  if (!bookingUrl) return null;
  const track = () => {
    const w = window as unknown as { gtag?: (...args: unknown[]) => void; fbq?: (...args: unknown[]) => void };
    if (typeof w.gtag === "function") w.gtag("event", "booking_click", { event_category: "booking", link_location: where });
    if (typeof w.fbq === "function") w.fbq("trackCustom", "BookingClick", { location: where });
  };
  return (
    <a href={bookingUrl} target="_blank" rel="noopener noreferrer" onClick={track} className={className}>
      {label}
      <span className="sr-only"> (opens a scheduling page in a new tab)</span>
    </a>
  );
}
