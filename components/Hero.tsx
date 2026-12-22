import WatchOverview from "@/components/WatchOverview";

export default function Hero() {
  return (
    <section className="pt-32 sm:pt-36 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-paper">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-6">
            AI Consulting &amp; Implementation for Small Businesses
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-ink leading-[1.08] tracking-tight mb-6">
            Make AI work for your business.
          </h1>

          <p className="text-lg sm:text-xl text-slate-700 max-w-xl mb-5 leading-relaxed">
            We help small businesses choose, set up and use AI tools like ChatGPT and Claude, automate repetitive work, and build the customer systems and websites to support them.
          </p>
          <p className="text-base text-slate-600 max-w-xl mb-10 leading-relaxed">
            In person across Murfreesboro, Smyrna, Nashville and Middle Tennessee. Remotely, anywhere.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="#contact"
              className="bg-ink hover:bg-slate-800 text-white font-semibold px-7 py-4 rounded-xl text-base text-center transition-colors"
            >
              Request a Free Consultation
            </a>
            <a
              href="/ai-opportunity-finder"
              className="bg-white hover:bg-slate-50 text-ink font-semibold px-7 py-4 rounded-xl text-base text-center border border-slate-300 transition-colors"
            >
              Find Your AI Opportunity
            </a>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            No technical background needed. Free consultation, upfront quote, no obligation. Or{" "}
            <a href="#services" className="text-ink font-medium underline underline-offset-4">explore our services</a>.
          </p>
        </div>

        <div className="lg:col-span-5">
          <WatchOverview />
        </div>
      </div>
    </section>
  );
}
