import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";

const steps = [
  {
    title: "Discover",
    description:
      "A free conversation about how your business runs, where time goes and what frustrates you. You get plain-English recommendations, including where AI isn't worth it.",
  },
  {
    title: "Implement",
    description:
      "We set up the tools, workflows, integrations or website, working with the software you already use wherever possible.",
  },
  {
    title: "Train & Support",
    description:
      "You and your team learn how everything works, with simple documentation. Follow-up support is included, and ongoing help is available.",
  },
];

const terms = ["Free first consultation", "Every project scoped individually", "Upfront quote before work begins", "No obligation to go ahead"];

export default function HowItWorks() {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-ink text-white" id="process">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          dark
          eyebrow="How it works"
          title="Business first. Technology second."
          intro="Three straightforward stages, and you know the scope and the price before anything starts."
        />

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 70} className="rounded-2xl border border-slate-700/80 bg-slate-900/40 p-7 h-full">
                <p className="text-xs font-semibold text-blue-300 tabular-nums mb-3">Step {i + 1}</p>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 rounded-2xl bg-white/5 border border-slate-700/80 px-7 py-6">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap gap-x-8 gap-y-3">
            {terms.map((term) => (
              <li key={term} className="flex gap-2.5 text-sm text-slate-200">
                <svg className="w-4 h-4 flex-shrink-0 mt-0.5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {term}
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="flex-shrink-0 bg-white hover:bg-slate-100 text-ink font-semibold px-6 py-3 rounded-xl text-sm text-center transition-colors"
          >
            Request a Free Consultation
          </a>
        </Reveal>
      </div>
    </section>
  );
}
