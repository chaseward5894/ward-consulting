const gettingStarted = [
  { step: "Tell us about your business", detail: "A short form or a phone call — in plain English" },
  { step: "Free consultation", detail: "We look at where AI or automation could save time, and where it wouldn't" },
  { step: "Clear recommendation", detail: "A written scope and upfront quote, with no obligation to go ahead" },
];

export default function Hero() {
  return (
    <section className="pt-32 sm:pt-36 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-paper">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-6">
            AI Consulting &amp; Implementation for Small Businesses
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-ink leading-[1.08] tracking-tight mb-6">
            Make AI work for your business.
          </h1>

          <p className="text-lg sm:text-xl text-slate-700 max-w-xl mb-5 leading-relaxed">
            We help small businesses turn artificial intelligence into practical results — less repetitive work, smoother operations, and powerful technology made usable without the complexity.
          </p>
          <p className="text-base text-slate-600 max-w-xl mb-10 leading-relaxed">
            From AI strategy, tool and plugin setup and team training to workflow automation, customer systems and websites, Ward Consulting helps businesses in Murfreesboro, Smyrna, Nashville and across Middle Tennessee — and remotely, anywhere — work smarter.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="#contact"
              className="bg-ink hover:bg-slate-800 text-white font-semibold px-7 py-4 rounded-xl text-base text-center transition-colors"
            >
              Request a Free Consultation
            </a>
            <a
              href="#services"
              className="bg-white hover:bg-slate-50 text-ink font-semibold px-7 py-4 rounded-xl text-base text-center border border-slate-300 transition-colors"
            >
              See How We Help
            </a>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            No technical background needed. We recommend AI only where it genuinely helps.
          </p>
        </div>

        {/* How to get started — typographic, no stock imagery */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-12px_rgba(15,23,42,0.12)]">
            <p className="text-sm font-semibold text-ink mb-1">Getting started</p>
            <p className="text-sm text-slate-500 mb-6">Business first. Technology second.</p>
            <ol className="space-y-5">
              {gettingStarted.map((item, i) => (
                <li key={item.step} className="flex gap-4">
                  <span className="flex-shrink-0 w-7 h-7 rounded-full border border-slate-300 text-xs font-semibold text-slate-600 flex items-center justify-center tabular-nums">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{item.step}</p>
                    <p className="text-sm text-slate-500 leading-snug">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 pt-5 border-t border-slate-100 text-xs text-slate-500">
              The first consultation is free, with no obligation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
