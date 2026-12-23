import Link from "next/link";
import Reveal from "@/components/Reveal";
import BookCall from "@/components/BookCall";
import { gsSource, gsStats } from "@/lib/research";

// Homepage: the gap between trying AI and running the business on it, then the
// two starter projects that close it. Figures and attribution live in lib/research.ts.
const starters = [
  {
    id: "ai-quick-start",
    name: "AI Quick Start",
    who: "For teams already trying ChatGPT or Claude",
    what: "We look at how your work gets done, set up the right AI tool for your team, build one workflow for a task you repeat every week, and train everyone on it.",
    note: "Fixed scope, quoted upfront.",
    href: "/?service=ai-quick-start#contact",
    cta: "Ask about an AI Quick Start",
  },
  {
    id: "ai-receptionist",
    name: "AI Phone Receptionist Setup",
    who: "For service businesses where work comes in by phone",
    what: "We set up an AI receptionist in your business's own account to answer common questions, take caller details and send you a summary, with calls that can't wait going to a person.",
    note: "A newer service: every setup is tested with you before it takes a real call.",
    href: "/?service=ai-receptionist#contact",
    cta: "Ask about receptionist setup",
  },
];

export default function ImplementationGap() {
  return (
    <section
      id="ai-implementation"
      aria-labelledby="ai-implementation-title"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-surface border-t border-slate-200"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">The implementation gap</p>
            <h2 id="ai-implementation-title" className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight text-ink mb-5">
              Using AI isn&apos;t the same as putting AI to work.
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-4">
              Most small business owners have tried AI. Far fewer have built it into the work that runs the business every day:
              the emails, quotes, calls, reports and follow-ups.
            </p>
            <p className="text-slate-600 leading-relaxed">
              That&apos;s the part we help with. We pick one real task, set up the right tool, test it with you and train your team,
              so AI becomes part of how the work gets done instead of something you open now and then.
            </p>
          </div>

          <Reveal className="lg:col-span-7">
            <figure className="rounded-2xl border border-slate-200 bg-paper p-6 sm:p-8">
              <figcaption className="text-sm font-semibold text-ink mb-6">
                What a {gsSource.publisher} survey found among alumni of its 10,000 Small Businesses program
              </figcaption>
              <ul className="space-y-6">
                {gsStats.map((s) => (
                  <li key={s.value}>
                    <div className="flex items-baseline gap-4">
                      <span className="text-4xl sm:text-5xl font-semibold tracking-tight text-ink tabular-nums w-24 sm:w-28 flex-shrink-0">
                        {s.value}%
                      </span>
                      <span className="text-slate-700 leading-snug">{s.label}</span>
                    </div>
                    {/* Bar length is the exact percentage of a full-width track */}
                    <div className="mt-2.5 h-2 rounded-full bg-slate-200" aria-hidden="true">
                      <div className={`h-2 rounded-full ${s.value === 15 ? "bg-accent" : "bg-ink"}`} style={{ width: `${s.value}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-7 text-xs text-slate-500 leading-relaxed">
                Source:{" "}
                <a href={gsSource.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">
                  {gsSource.publisher}, &ldquo;{gsSource.title}&rdquo; ({gsSource.date})
                </a>
                , {gsSource.sample}. The figures describe program alumni, not all U.S. small businesses. Ward Consulting is not
                affiliated with or endorsed by Goldman Sachs.
              </p>
            </figure>
          </Reveal>
        </div>

        <div className="mt-12 sm:mt-14">
          <h3 className="text-xl font-semibold text-ink mb-5">Two easy ways to start</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {starters.map((s, i) => (
              <Reveal key={s.id} delay={i * 70} className="rounded-2xl border border-slate-200 bg-surface p-7 flex flex-col h-full">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-2">Starter project</p>
                <h4 className="text-lg font-semibold text-ink">{s.name}</h4>
                <p className="mt-1 text-sm font-medium text-slate-500">{s.who}</p>
                <p className="mt-4 text-sm text-slate-700 leading-relaxed">{s.what}</p>
                <p className="mt-3 text-sm text-slate-500">{s.note}</p>
                <Link
                  href={s.href}
                  className="mt-6 self-start bg-ink hover:bg-slate-800 text-white font-semibold px-5 py-3 rounded-xl text-sm transition-colors"
                >
                  {s.cta}
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-600">
            Something bigger or different in mind? Every larger project is scoped and quoted individually.{" "}
            <BookCall
              where="implementation_gap"
              className="font-semibold text-accent underline underline-offset-4 hover:text-ink"
            />
            .
          </p>
        </div>
      </div>
    </section>
  );
}
