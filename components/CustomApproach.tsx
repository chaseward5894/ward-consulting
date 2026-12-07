import Reveal from "@/components/Reveal";

const commitments = [
  {
    title: "Every project is scoped individually",
    detail: "No packages to squeeze into. The work is shaped around your business and what you want to accomplish.",
  },
  {
    title: "Businesses of different sizes and budgets",
    detail: "Some projects are a single automation. Others are a broader AI strategy with hands-on implementation.",
  },
  {
    title: "Costs explained before work begins",
    detail: "You'll get a clear scope of work and an upfront quote, so you know what you're agreeing to.",
  },
  {
    title: "No unnecessary software or services",
    detail: "If a simpler process or a tool you already own does the job, that's what we'll recommend.",
  },
  {
    title: "No obligation after the consultation",
    detail: "The first conversation is free. If it isn't a fit, you'll still leave with useful advice.",
  },
];

export default function CustomApproach() {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-slate-200" id="approach">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">Custom project quotes</p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight text-ink mb-6">
            Solutions built around your business. Not a price list.
          </h2>
          <div className="space-y-4 text-lg text-slate-600 leading-relaxed">
            <p>
              Every business is different. Some need a simple automation that saves a few hours each week. Others need a broader AI strategy, new systems or hands-on implementation.
            </p>
            <p>
              We start by understanding your business, identifying opportunities, and recommending solutions that make sense for your goals and budget. You&apos;ll receive a clear scope of work and an upfront quote before any project begins.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-block mt-8 bg-ink hover:bg-slate-800 text-white font-semibold px-7 py-4 rounded-xl text-base text-center transition-colors"
          >
            Request a Free Consultation
          </a>
          <p className="mt-4 text-sm text-slate-500">Ongoing support and retainer arrangements are available on request.</p>
        </div>

        <ul className="lg:col-span-7 border border-slate-200 rounded-2xl divide-y divide-slate-200 bg-paper self-start">
          {commitments.map((item, i) => (
            <li key={item.title}>
              <Reveal delay={i * 50} className="flex gap-4 p-6">
                <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <div>
                  <h3 className="font-semibold text-ink mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
