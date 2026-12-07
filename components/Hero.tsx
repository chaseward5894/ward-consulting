const approach = [
  { step: "Discover", detail: "Learn how your business actually runs" },
  { step: "Recommend", detail: "Point out where AI or automation fits — and where it doesn't" },
  { step: "Build", detail: "Set up the tools and workflows" },
  { step: "Train", detail: "Make sure you and your team can use them" },
  { step: "Support", detail: "Adjust as your business changes" },
];

export default function Hero() {
  return (
    <section className="pt-32 sm:pt-36 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-paper">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-6">
            AI Consulting &amp; Business Automation · Middle Tennessee &amp; Remote
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-ink leading-[1.08] tracking-tight mb-6">
            Smarter systems. Less busywork. More time to run your business.
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 max-w-xl mb-10 leading-relaxed">
            Ward Consulting helps small businesses in Murfreesboro, Smyrna, Nashville and the surrounding area put AI and automation to work on the repetitive tasks that eat up your week — explained in plain English, and set up for you. Not local? I work with businesses anywhere remotely.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="#contact"
              className="bg-ink hover:bg-slate-800 text-white font-semibold px-7 py-4 rounded-xl text-base text-center transition-colors"
            >
              Book a Free Consultation
            </a>
            <a
              href="#services"
              className="bg-white hover:bg-slate-50 text-ink font-semibold px-7 py-4 rounded-xl text-base text-center border border-slate-300 transition-colors"
            >
              See What We Do
            </a>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            No technical background needed. No pressure to buy software you don&apos;t need.
          </p>
        </div>

        {/* Approach panel — typographic, no stock imagery */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-12px_rgba(15,23,42,0.12)]">
            <p className="text-sm font-semibold text-ink mb-1">How an engagement works</p>
            <p className="text-sm text-slate-500 mb-6">Business first. Technology second.</p>
            <ol className="space-y-4">
              {approach.map((item, i) => (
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
          </div>
        </div>
      </div>
    </section>
  );
}
