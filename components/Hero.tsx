import BookCall from "@/components/BookCall";
import { MESSAGE_LABEL, primaryCta } from "@/lib/cta";
import OpportunityFinder from "@/components/OpportunityFinder";
import WatchOverview from "@/components/WatchOverview";

// Assessment-first hero. Desktop: introduction on the left, the live AI Opportunity Finder on the right.
// Mobile: headline, one line of copy and where we work, then the Finder straight away, then the booking button.
// While the Finder shows a result, the booking row below it hides on phones: the result has its own button.
const finderIntro = {
  title: "What could AI take off your plate?",
  text: "Answer 7 quick questions about your business. We'll show you one practical way AI or automation could help.",
  badges: ["Free", "2 minutes", "No email required"],
};

export default function Hero() {
  return (
    <section className="pt-[5.5rem] sm:pt-32 lg:pt-36 pb-16 sm:pb-20 lg:pb-24 px-4 sm:px-6 lg:px-8 bg-paper">
      <div className="group/hero max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-x-12 xl:gap-x-14 gap-y-6 sm:gap-y-8">
        <div className="lg:col-span-6 lg:row-start-1 lg:pt-6">
          <h1 className="text-[2.5rem] sm:text-5xl lg:text-[3.5rem] font-semibold text-ink leading-[1.08] tracking-tight mb-3 sm:mb-6">
            Make AI work for your business.
          </h1>

          <p className="text-base sm:text-xl text-slate-700 max-w-xl leading-relaxed">
            Spend less time chasing estimates, sorting customer inquiries, and handling paperwork. We set up AI tools and agents that handle routine work and flag what needs your attention.
          </p>
          <p className="mt-3 sm:mt-5 flex items-start gap-2 text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 sm:mt-1 flex-shrink-0 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>
              In person across Murfreesboro, Smyrna, Nashville and Middle Tennessee. Remotely, anywhere.
            </span>
          </p>
        </div>

        <section id="assessment" aria-label="AI Opportunity Finder" className="scroll-mt-20 lg:col-start-7 lg:col-span-6 lg:row-start-1 lg:row-span-2">
          <OpportunityFinder location="home_hero" intro={finderIntro} />
        </section>

        <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2 max-lg:group-has-[[data-finder-result]]/hero:hidden">
          <div className="flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-4">
            <BookCall where="hero" fallback className={primaryCta} />
            <WatchOverview />
          </div>
          <p className="mt-6 text-sm text-slate-500 max-w-xl leading-relaxed">
            No technical background needed. Free consultation, upfront quote, no obligation. Prefer to write?{" "}
            <a href="#contact" className="text-ink font-medium underline underline-offset-4">{MESSAGE_LABEL}</a> or{" "}
            <a href="#services" className="text-ink font-medium underline underline-offset-4">explore our services</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
