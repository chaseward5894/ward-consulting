import BookCall from "@/components/BookCall";
import OpportunityFinder from "@/components/OpportunityFinder";
import WatchOverview from "@/components/WatchOverview";

// Assessment-first hero. Desktop: introduction on the left, the live AI Opportunity Finder on the right.
// Mobile: headline and one line of copy, then the Finder straight away, then the booking button.
const finderIntro = {
  title: "What could AI take off your plate?",
  text: "Answer 7 quick questions about your business. We'll show you one practical way AI or automation could help.",
  badges: ["Free", "2 minutes", "No email required"],
};

export default function Hero() {
  return (
    <section className="pt-[5.5rem] sm:pt-32 lg:pt-36 pb-16 sm:pb-20 lg:pb-24 px-4 sm:px-6 lg:px-8 bg-paper">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-x-12 xl:gap-x-14 gap-y-6 sm:gap-y-8">
        <div className="lg:col-span-6 lg:row-start-1 lg:pt-6">
          <p className="hidden sm:block text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-6">
            AI Consulting &amp; Implementation for Small Businesses
          </p>

          <h1 className="text-[2.5rem] sm:text-5xl lg:text-[3.5rem] font-semibold text-ink leading-[1.08] tracking-tight mb-3 sm:mb-6">
            Make AI work for your business.
          </h1>

          <p className="text-base sm:text-xl text-slate-700 max-w-xl leading-relaxed">
            We help small businesses put AI to work, automate repetitive tasks, and spend less time on the busywork.
          </p>
          <p className="hidden sm:block mt-5 text-base text-slate-600 max-w-xl leading-relaxed">
            In person across Murfreesboro, Smyrna, Nashville and Middle Tennessee. Remotely, anywhere.
          </p>
        </div>

        <section id="assessment" aria-label="AI Opportunity Finder" className="scroll-mt-20 lg:col-start-7 lg:col-span-6 lg:row-start-1 lg:row-span-2">
          <OpportunityFinder location="home_hero" intro={finderIntro} />
        </section>

        <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2">
          <div className="flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-4">
            <BookCall
              where="hero"
              label="Book a Free Consultation"
              className="bg-white hover:bg-slate-50 text-ink font-semibold px-7 py-4 rounded-xl text-base text-center border border-slate-300 transition-colors"
            />
            <WatchOverview />
          </div>
          <p className="mt-6 text-sm text-slate-500 max-w-xl leading-relaxed">
            No technical background needed. Free consultation, upfront quote, no obligation. Prefer to write?{" "}
            <a href="#contact" className="text-ink font-medium underline underline-offset-4">Send us a message</a> or{" "}
            <a href="#services" className="text-ink font-medium underline underline-offset-4">explore our services</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
