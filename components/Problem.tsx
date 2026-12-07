import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";

const problems = [
  {
    title: "Repetitive tasks",
    description:
      "Re-typing the same information, sending the same emails, building the same report every week. Necessary work — but it doesn't need your attention every time.",
  },
  {
    title: "Disconnected systems",
    description:
      "Your calendar, inbox, spreadsheets, invoicing and website don't talk to each other, so you end up copying information between them by hand.",
  },
  {
    title: "Missed opportunities",
    description:
      "A new inquiry sits unanswered while you're on a job. A happy customer is never asked for a review. A follow-up slips through the cracks.",
  },
  {
    title: "Administrative overload",
    description:
      "The paperwork, scheduling and back-and-forth that pile up after hours — time that would be better spent on customers, your team, or your family.",
  },
];

export default function Problem() {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-slate-200" id="problems">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Problems we solve"
          title="Most small businesses don't need more software. They need less busywork."
          intro="If you're the owner, you're probably also the scheduler, the bookkeeper, the marketer and the IT department. These are the problems where practical AI and automation help most."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
          {problems.map((problem, i) => (
            <Reveal key={problem.title} delay={i * 60} className="bg-white p-7 sm:p-8">
              <p className="text-xs font-semibold text-slate-400 tabular-nums mb-3">0{i + 1}</p>
              <h3 className="text-lg font-semibold text-ink mb-2">{problem.title}</h3>
              <p className="text-slate-600 leading-relaxed">{problem.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
