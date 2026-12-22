import Link from "next/link";
import BookCall from "@/components/BookCall";

// Closing call to action for inner pages; the form itself lives on the homepage
export default function CtaBand({
  title = "Not sure where to start?",
  text = "Tell us how your business runs today. The first consultation is free, you get an upfront quote, and there's no obligation.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-ink text-white">
      {/* Text above the buttons: three buttons beside the text squeezed the heading on laptop screens. */}
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-3">{title}</h2>
          <p className="text-slate-300 leading-relaxed">{text}</p>
        </div>
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
          <Link
            href="/#contact"
            className="bg-white hover:bg-slate-100 text-ink font-semibold px-7 py-4 rounded-xl text-base text-center transition-colors"
          >
            Request a Free Consultation
          </Link>
          <BookCall
            where="cta_band"
            className="border border-slate-600 hover:border-slate-400 text-white font-semibold px-7 py-4 rounded-xl text-base text-center transition-colors"
          />
          <a
            href="tel:6156639319"
            className="border border-slate-600 hover:border-slate-400 text-white font-semibold px-7 py-4 rounded-xl text-base text-center transition-colors"
          >
            Call (615) 663-9319
          </a>
        </div>
      </div>
    </section>
  );
}
