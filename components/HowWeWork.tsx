import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";

const steps = [
  {
    title: "Discover",
    description:
      "We start with a conversation about your business — how work comes in, where time goes, and what frustrates you. No technology recommendations until we understand the problem.",
  },
  {
    title: "Recommend",
    description:
      "You get plain-English recommendations: where AI can help, what's worth automating, which tools fit, and what isn't worth the effort or cost. Sometimes the answer is a simpler process, not a new tool.",
  },
  {
    title: "Build",
    description:
      "We implement the plan — AI tools, workflows, integrations or a website — using tools that fit your budget and the systems you already rely on wherever possible.",
  },
  {
    title: "Train",
    description:
      "You and your team learn how everything works, with simple documentation you can come back to. The goal is that you're comfortable using it, not dependent on us.",
  },
  {
    title: "Support",
    description:
      "Businesses change. We're available to answer questions, make adjustments and help you take the next step when you're ready.",
  },
];

export default function HowWeWork() {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-ink" id="process">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          dark
          eyebrow="How we work"
          title="Practical implementation, not just a presentation"
          intro="Consulting is only useful if something actually changes. Every engagement follows the same five steps, scaled to the size of the project."
        />

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-slate-700/60 border border-slate-700/60 rounded-2xl overflow-hidden">
          {steps.map((step, i) => (
            <li key={step.title} className="bg-ink">
              <Reveal delay={i * 70} className="p-6 h-full">
                <p className="text-sm font-semibold text-blue-300 tabular-nums mb-6">0{i + 1}</p>
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
