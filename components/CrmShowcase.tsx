import Reveal from "@/components/Reveal";

// The Ward CRM, our own internal prospecting system, shown with made-up records.
// Never put a real business, person, phone number or email in here, and never
// add results (counts, replies, revenue) that aren't documented.
const sample = [
  { name: "Example Heating & Air", meta: "HVAC · Sampletown", tag: "Call back · Tue" },
  { name: "Sample Street Plumbing", meta: "Plumbing · Sampletown", tag: "New" },
  { name: "Placeholder Lawn Co.", meta: "Landscaping · Sampletown", tag: "New" },
];

const parts = [
  {
    title: "Finds and checks businesses",
    detail: "Pulls local businesses from open map data, then checks each one against its own website before anything else happens.",
  },
  {
    title: "Scores the fit, with sources",
    detail: "Every reason behind a score links to where it came from, and anything uncertain is labeled as a guess, not a fact.",
  },
  {
    title: "AI-assisted research and drafts",
    detail: "AI researches and drafts short outreach emails, which pass written rules and checks before anything can be sent.",
  },
  {
    title: "A daily call list a person works",
    detail: "Talking points per business, one-tap outcomes and notes, and callbacks that roll forward until they're done.",
  },
  {
    title: "Guardrails built in",
    detail: "Do-not-contact requests are honored everywhere, duplicate checks stop the same business being contacted twice, and paid data sources are locked off.",
  },
];

export default function CrmShowcase() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      <div className="lg:col-span-5">
        <p className="inline-flex items-center rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">Internal system · sample data</p>
        <h2 className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
          Ward CRM: the AI-assisted system we built to run our own outreach
        </h2>
        <p className="mt-4 text-slate-600 leading-relaxed">
          We use AI in our own business every day, not just in demos. Ward CRM is the prospecting system we built and run for
          ourselves. It&apos;s an internal tool, not a client project, and the records shown here are made up.
        </p>
        <ul className="mt-6 space-y-4">
          {parts.map((p) => (
            <li key={p.title} className="flex gap-3">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-ink">{p.title}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{p.detail}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-slate-500">The same approach works for a business&apos;s own leads, customers or follow-ups.</p>
      </div>

      <Reveal className="lg:col-span-7">
        {/* A simplified rendering of the Calls page with fictional records, not a screenshot */}
        <figure className="rounded-2xl border border-slate-200 bg-surface shadow-sm overflow-hidden" aria-label="Simplified view of the Ward CRM calls page with fictional sample records">
          <div className="flex items-center justify-between border-b border-slate-200 bg-paper px-5 py-3">
            <span className="text-sm font-semibold text-ink">Calls for today</span>
            <span className="text-xs text-slate-500">Sample data</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-5">
            <ul className="sm:col-span-2 border-b sm:border-b-0 sm:border-r border-slate-200 p-3 space-y-2">
              {sample.map((s, i) => (
                <li key={s.name} className={`rounded-lg px-3 py-2.5 ${i === 1 ? "bg-accent-soft ring-1 ring-accent/30" : ""}`}>
                  <p className="text-sm font-semibold text-ink">{s.name}</p>
                  <p className="text-xs text-slate-500">{s.meta}</p>
                  <span className="mt-1 inline-block rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">{s.tag}</span>
                </li>
              ))}
            </ul>
            <div className="sm:col-span-3 p-5">
              <p className="text-base font-semibold text-ink">Sample Street Plumbing</p>
              <p className="text-xs text-slate-500">Plumbing · Sampletown · (555) 010-0000</p>
              <dl className="mt-4 space-y-2 text-xs">
                <div className="flex gap-2">
                  <dt className="w-20 flex-shrink-0 text-slate-500">Why them</dt>
                  <dd className="text-slate-700">Site offers free estimates by phone <span className="text-accent">[source]</span></dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-20 flex-shrink-0 text-slate-500">Ask for</dt>
                  <dd className="text-slate-700">The owner (no name found)</dd>
                </div>
              </dl>
              <div className="mt-4 rounded-lg bg-paper border border-slate-200 p-3 text-xs text-slate-600 leading-relaxed">
                <p className="font-semibold text-ink mb-1">Talking points</p>
                Open, say why you&apos;re calling, ask how quote requests are handled today, then offer a free 15-minute call.
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {["No answer", "Left voicemail", "Call back later", "Interested", "Meeting booked", "Not interested"].map((o) => (
                  <span key={o} className="rounded-md border border-slate-300 px-2 py-1 text-[11px] text-slate-700">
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
