import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";

const automationIncludes = [
  "Custom lead intake form built for your business",
  "Google Sheets lead tracker with status fields",
  "Instant email alert to you when a new lead comes in",
  "Automatic confirmation email to the customer",
  "Automated follow-up reminders for untouched leads",
  "Review request email triggered when a job is marked Completed",
  "Simple handoff documentation so you know how it all works",
  "Optional follow-up support after delivery",
];

const landingPageIncludes = [
  "Clean, mobile-friendly landing page built for your business",
  "Professional design that looks credible to new customers",
  "Lead form integrated directly into your new site",
  "Fully connected to the automation system from day one",
  "Simple and fast — no bloated page builders or CMS to manage",
];

const starters = [
  {
    name: "Automation Setup",
    tag: "Most popular",
    fit: "Lead response + Google review automation, connected to your existing website.",
    price: "$300",
    includes: automationIncludes,
  },
  {
    name: "Automation + Landing Page",
    tag: "Best value",
    fit: "The full setup for businesses that don't have a website yet.",
    price: "$600",
    note: "Save $100 vs. buying separately",
    includes: [...automationIncludes, ...landingPageIncludes],
    featured: true,
  },
  {
    name: "Landing Page Only",
    tag: "Standalone",
    fit: "A professional one-page site, no automation package needed.",
    price: "$400",
    includes: landingPageIncludes,
  },
];

export default function Package() {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-slate-200" id="pricing">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Starter services"
          title="Fixed-price starting points"
          intro={
            <>
              Some needs are common enough to price up front. These one-time projects are a simple way to start working together — not the full extent of what we do.{" "}
              <span className="text-slate-500">No recurring fees or subscriptions. Retainer arrangements available on request.</span>
            </>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
          {starters.map((offer, i) => (
            <Reveal
              key={offer.name}
              delay={i * 60}
              className={`rounded-2xl p-7 flex flex-col h-full ${
                offer.featured ? "bg-ink text-white" : "bg-paper border border-slate-200"
              }`}
            >
              <p
                className={`text-xs font-semibold uppercase tracking-[0.14em] mb-4 ${
                  offer.featured ? "text-blue-300" : "text-accent"
                }`}
              >
                {offer.tag}
              </p>
              <h3 className={`text-lg font-semibold mb-1 ${offer.featured ? "text-white" : "text-ink"}`}>
                {offer.name}
              </h3>
              <p className={`text-sm leading-relaxed mb-6 ${offer.featured ? "text-slate-300" : "text-slate-600"}`}>
                {offer.fit}
              </p>
              <div className="mb-6">
                <span className={`text-4xl font-semibold tracking-tight ${offer.featured ? "text-white" : "text-ink"}`}>
                  {offer.price}
                </span>
                <span className={`text-sm ml-2 ${offer.featured ? "text-slate-400" : "text-slate-500"}`}>one-time</span>
                {offer.note && <p className="text-blue-300 text-xs mt-1 font-medium">{offer.note}</p>}
              </div>

              <details className="group mb-6 flex-1">
                <summary
                  className={`cursor-pointer list-none text-sm font-medium flex items-center gap-2 ${
                    offer.featured ? "text-slate-200 hover:text-white" : "text-slate-700 hover:text-ink"
                  }`}
                >
                  <svg className="w-4 h-4 transition-transform group-open:rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  What&apos;s included ({offer.includes.length})
                </summary>
                <ul className="mt-4 space-y-2.5">
                  {offer.includes.map((item) => (
                    <li
                      key={item}
                      className={`flex gap-3 text-sm ${offer.featured ? "text-slate-300" : "text-slate-700"}`}
                    >
                      <svg
                        className={`w-4 h-4 flex-shrink-0 mt-0.5 ${offer.featured ? "text-blue-300" : "text-accent"}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </details>

              <a
                href="#contact"
                className={`block w-full text-center font-semibold py-3.5 rounded-xl text-sm transition-colors ${
                  offer.featured
                    ? "bg-white text-ink hover:bg-slate-100"
                    : "bg-ink text-white hover:bg-slate-800"
                }`}
              >
                Get Started
              </a>
              <p className={`text-center text-xs mt-3 ${offer.featured ? "text-slate-400" : "text-slate-500"}`}>
                Starts with a free consultation.
              </p>
            </Reveal>
          ))}
        </div>

        {/* Everything else is scoped individually */}
        <Reveal className="border border-slate-200 rounded-2xl p-7 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent mb-3">Custom quote</p>
            <h3 className="text-lg font-semibold text-ink mb-2">
              AI consulting, assessments, training and custom implementations
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Broader work depends on your business, your tools and what you want to accomplish, so it&apos;s quoted individually after we talk.
            </p>
          </div>
          <a
            href="#contact"
            className="flex-shrink-0 bg-white hover:bg-slate-50 text-ink font-semibold px-6 py-3.5 rounded-xl text-sm text-center border border-slate-300 transition-colors"
          >
            Let&apos;s Discuss Your Project
          </a>
        </Reveal>
      </div>
    </section>
  );
}
