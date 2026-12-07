import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";

type Kind = "Automation" | "AI-assisted" | "AI training" | "Website";

const examples: { business: string; kind: Kind; situation: string; approach: string }[] = [
  {
    business: "Electrician or HVAC company",
    kind: "Automation",
    situation:
      "New inquiries come in while the owner is on a job, and some go cold before anyone calls back.",
    approach:
      "A lead form that instantly alerts the owner, sends the customer a confirmation, logs the lead in a tracking sheet, sends a reminder if no one follows up, and requests a Google review when the job is marked complete.",
  },
  {
    business: "Small office or contractor",
    kind: "Automation",
    situation:
      "Someone spends an hour every Monday copying numbers from several spreadsheets into a weekly summary.",
    approach:
      "A spreadsheet automation that pulls the numbers together and emails the summary on a schedule, so the report is waiting when the week starts.",
  },
  {
    business: "Owner-operator who writes everything",
    kind: "AI training",
    situation:
      "Quotes, customer emails and social posts all get written from scratch, usually late at night.",
    approach:
      "Hands-on training with ChatGPT or a similar tool, a set of reusable prompts for the owner's common tasks, and simple ground rules for what information should never be pasted into an AI tool.",
  },
  {
    business: "Cleaning or lawn care service",
    kind: "Automation",
    situation:
      "Customers forget appointments, and the office spends time calling to confirm.",
    approach:
      "Automatic reminder messages sent before each appointment from the schedule you already keep, with a clear way for customers to reach you if plans change.",
  },
  {
    business: "Busy front office",
    kind: "AI-assisted",
    situation:
      "The same questions arrive by email over and over, and replies take time to write.",
    approach:
      "An AI-assisted workflow that drafts replies to common questions for a person to review and send — speeding things up without letting software answer customers unchecked.",
  },
  {
    business: "Business without a website",
    kind: "Website",
    situation:
      "Customers can only find the business through word of mouth or a Facebook page.",
    approach:
      "A clean, mobile-friendly landing page with a lead form connected to the same tracking and follow-up system described above.",
  },
];

const kindStyles: Record<Kind, string> = {
  Automation: "bg-slate-100 text-slate-700",
  "AI-assisted": "bg-accent-soft text-accent",
  "AI training": "bg-accent-soft text-accent",
  Website: "bg-slate-100 text-slate-700",
};

export default function Examples() {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-paper" id="examples">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Real-world examples"
          title="What this can look like in a small business"
          intro="These are illustrative examples of common situations and practical ways to approach them — not client case studies or promised results. Your solution would be shaped around how your business actually works."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {examples.map((example, i) => (
            <Reveal
              key={example.business}
              delay={(i % 3) * 60}
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col h-full"
            >
              <div className="flex items-start justify-between gap-3 mb-5">
                <h3 className="text-base font-semibold text-ink leading-snug">{example.business}</h3>
                <span className={`flex-shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full ${kindStyles[example.kind]}`}>
                  {example.kind}
                </span>
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400 mb-1.5">The situation</p>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">{example.situation}</p>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400 mb-1.5">A practical approach</p>
              <p className="text-sm text-slate-700 leading-relaxed">{example.approach}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
