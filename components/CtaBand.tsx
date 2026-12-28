import Link from "next/link";
import BookCall from "@/components/BookCall";
import { MESSAGE_LABEL, primaryCtaOnDark, secondaryCtaOnDark } from "@/lib/cta";

// Closing call to action for inner pages. Booking is the main action; calling is
// the second; the contact form (on the homepage) is a plain link for people who'd rather write.
export default function CtaBand({
  title = "Not sure where to start?",
  text = "Tell us how your business runs today. The first consultation is free, you get an upfront quote, and there's no obligation.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-ink text-white">
      {/* Text above the buttons: buttons beside the text squeezed the heading on laptop screens. */}
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-3">{title}</h2>
          <p className="text-slate-300 leading-relaxed">{text}</p>
        </div>
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
          <BookCall where="cta_band" fallback className={primaryCtaOnDark} />
          <a href="tel:6156639319" className={secondaryCtaOnDark}>
            Call (615) 663-9319
          </a>
          <Link
            href="/#contact"
            className="tap justify-center sm:ml-3 py-2 text-base font-semibold text-white underline underline-offset-4 decoration-slate-500 hover:decoration-white"
          >
            Or {MESSAGE_LABEL.toLowerCase()} <span className="sr-only">(contact form on the homepage)</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
