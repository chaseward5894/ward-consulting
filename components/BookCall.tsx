"use client";

import Link from "next/link";
import { bookingUrl } from "@/lib/booking";
import { BOOK_LABEL, MESSAGE_LABEL } from "@/lib/cta";

// "Book a 15-minute call" link to the booking page (lib/booking.ts). It opens Google
// Calendar in a new tab, so it says so: a small arrow icon on screen and a note for
// screen readers. If booking is switched off it renders nothing, or, with
// `fallback`, a link to the contact form instead.
//
// Tracking: a click sends GA4 "booking_click" and a Meta custom event
// "BookingClick" only. It never sends generate_lead or the Pixel's Lead event:
// those fire once, when the contact form succeeds, so a visitor who clicks
// here and also fills in the form is never counted as two leads.
export default function BookCall({
  className = "",
  label = BOOK_LABEL,
  where,
  fallback = false,
  icon = true,
}: {
  className?: string;
  label?: React.ReactNode;
  where: string;
  fallback?: boolean;
  icon?: boolean;
}) {
  if (!bookingUrl) {
    return fallback ? (
      <Link href="/#contact" className={className}>
        {MESSAGE_LABEL}
      </Link>
    ) : null;
  }
  const track = () => {
    const w = window as unknown as { gtag?: (...args: unknown[]) => void; fbq?: (...args: unknown[]) => void };
    if (typeof w.gtag === "function") w.gtag("event", "booking_click", { event_category: "booking", link_location: where });
    if (typeof w.fbq === "function") w.fbq("trackCustom", "BookingClick", { location: where });
  };
  return (
    <a href={bookingUrl} target="_blank" rel="noopener noreferrer" onClick={track} className={className}>
      {label}
      {icon && (
        <svg className="w-4 h-4 flex-shrink-0 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 01-1 1H6a1 1 0 01-1-1V7a1 1 0 011-1h4" />
        </svg>
      )}
      <span className="sr-only"> (opens a scheduling page in a new tab)</span>
    </a>
  );
}
