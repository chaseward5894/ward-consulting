import Reveal from "@/components/Reveal";

// The Ward CRM, our own internal system, explained in general terms, with an
// illustrative view of the same setup pointed at a business's own customers.
// Never put a real business, person, phone number or email in here, and never
// add results (counts, replies, revenue) that aren't documented.
const sample = [
  { name: "Pat Example", meta: "Water heater quote", tag: "Follow up today" },
  { name: "Sam Sample", meta: "AC tune-up", tag: "Quote sent Mon" },
  { name: "Lee Placeholder", meta: "Panel upgrade", tag: "Call back Fri" },
];

const parts = [
  {
    title: "Everything in one place",
    detail: "Every contact, note and next step in one list, instead of scattered across email, texts and memory.",
  },
  {
    title: "Facts with sources",
    detail: "Anything the system records links back to where it came from, and anything uncertain is labeled as a guess, not a fact.",
  },
  {
    title: "AI-assisted drafts, with rules",
    detail: "AI drafts short emails, which must pass written rules and checks before anything can be sent.",
  },
  {
    title: "A daily list a person works",
    detail: "One-tap outcomes and notes, and callbacks that roll forward until they're done.",
  },
  {
    title: "Guardrails built in",
    detail: "Do-not-contact requests are honored everywhere, duplicate checks stop anyone being contacted twice, and paid data sources are locked off.",
  },
];

export default function CrmShowcase() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      <div className="lg:col-span-5">
        <p className="inline-flex items-center rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">Internal system · sample data</p>
        <h2 className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
          Ward CRM: the AI-assisted system we built to run our own business
        </h2>
        <p className="mt-4 text-slate-600 leading-relaxed">
          We use AI in our own business every day, not just in demos. Ward CRM is the system we built and run for ourselves. It&apos;s an
          internal tool, not a client project. The example shows the same setup pointed at a business&apos;s own customers, with
          made-up records.
        </p>
        <ul className="mt-6 space-y-4">
          {parts.map((p) => (
            <li key={p.title} className="flex gap-3">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
              <div>
                <p className="text-base sm:text-sm font-semibold text-ink">{p.title}</p>
                <p className="text-base sm:text-sm text-slate-600 leading-relaxed">{p.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <Reveal className="lg:col-span-7">
        {/* An illustrative follow-up list with fictional records, not a screenshot */}
        <figure className="rounded-2xl border border-slate-200 bg-surface shadow-sm overflow-hidden" aria-label="Illustrative quote follow-up list with fictional sample customers">
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-paper px-5 py-3">
            <span className="text-sm font-semibold text-ink">Quote follow-ups for today</span>
            <span className="text-xs text-slate-500">Illustrative · sample data</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-5">
            <ul className="sm:col-span-2 border-b sm:border-b-0 sm:border-r border-slate-200 p-3 space-y-2">
              {sample.map((s, i) => (
                <li key={s.name} className={`rounded-lg px-3 py-2.5 ${i === 0 ? "bg-accent-soft ring-1 ring-accent/30" : ""}`}>
                  <p className="text-sm font-semibold text-ink">{s.name}</p>
                  <p className="text-xs text-slate-500">{s.meta}</p>
                  <span className="mt-1 inline-block rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">{s.tag}</span>
                </li>
              ))}
            </ul>
            <div className="sm:col-span-3 p-5">
              <p className="text-base font-semibold text-ink">Pat Example</p>
              <p className="text-xs text-slate-500">Water heater quote · (555) 010-0000</p>
              <dl className="mt-4 space-y-2 text-xs">
                <div className="flex gap-2">
                  <dt className="w-20 flex-shrink-0 text-slate-500">Last contact</dt>
                  <dd className="text-slate-700">Quote emailed Monday</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-20 flex-shrink-0 text-slate-500">Next step</dt>
                  <dd className="text-slate-700">Check they got it and answer questions</dd>
                </div>
              </dl>
              <div className="mt-4 rounded-lg bg-paper border border-slate-200 p-3 text-xs text-slate-600 leading-relaxed">
                <p className="font-semibold text-ink mb-1">Talking points</p>
                Ask whether the quote made sense, answer any questions, then offer a time for the work.
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {["No answer", "Left voicemail", "Call back later", "Booked the job", "Not right now"].map((o) => (
                  <span key={o} className="rounded-md border border-slate-300 px-2 py-1 text-xs text-slate-700">
                    {o}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </figure>
      </Reveal>
    </div>
  );
}
