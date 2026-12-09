import Reveal from "@/components/Reveal";
import Link from "next/link";

// Everything in liveSteps runs on this website today. Keep it that way: if a step
// is removed from the real system, remove it here too.
const liveSteps = [
  {
    title: "You submit the form",
    detail: "Spam checks run first: a hidden bot trap, a timing check, rate limits and duplicate detection.",
  },
  {
    title: "The lead is logged",
    detail: "A new row is added to a Google Sheet tracker with the details, the service chosen and a status of New.",
  },
  {
    title: "The owner is alerted",
    detail: "An email arrives with everything needed to follow up. Hitting reply goes straight to you.",
  },
  {
    title: "You get a confirmation",
    detail: "An email from hello@wardconsultingco.com confirms the request was received.",
  },
  {
    title: "Failures are caught",
    detail: "If the sheet or an email fails, the system flags it — and the form says so instead of pretending it worked.",
  },
];

type Kind = "AI training" | "AI-assisted" | "Automation";

const scenarios: { business: string; kind: Kind; situation: string; approach: string }[] = [
  {
    business: "Owner-operator who writes everything",
    kind: "AI training",
    situation: "Quotes, customer emails and social posts all get written from scratch, usually late at night.",
    approach:
      "Hands-on training with ChatGPT or a similar tool, reusable prompts for the owner's common tasks, and simple ground rules for what information should never be pasted into an AI tool.",
  },
  {
    business: "Busy front office",
    kind: "AI-assisted",
    situation: "The same questions arrive by email over and over, and replies take time to write.",
    approach:
      "An AI-assisted workflow that drafts replies to common questions for a person to review and send — faster, without letting software answer customers unchecked.",
  },
  {
    business: "Electrician or HVAC company",
    kind: "Automation",
    situation: "New inquiries come in while the owner is on a job, and some go cold before anyone calls back.",
    approach:
      "A lead system like the one above, plus a reminder when a lead hasn't been contacted and a Google review request when the job is marked complete.",
  },
  {
    business: "Small office or contractor",
    kind: "Automation",
    situation: "Someone spends an hour every Monday copying numbers from several spreadsheets into a weekly summary.",
    approach:
      "A spreadsheet automation that pulls the numbers together and emails the summary on a schedule — with an AI-written plain-English overview if that's useful.",
  },
];

const kindStyles: Record<Kind, string> = {
  "AI training": "bg-accent-soft text-accent",
  "AI-assisted": "bg-accent-soft text-accent",
  Automation: "bg-slate-100 text-slate-700",
};

// The real lead system behind this site's form, plus illustrative scenarios.
// Used on /our-work.
export default function LeadSystem() {
  return (
    <>
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-3">A real system, running on this website</h2>
          <p className="text-slate-600 leading-relaxed">
            The consultation form on our homepage is connected to the working lead system shown in the lead capture video above. Every request sent through it follows these steps.
          </p>
        </div>
        <Reveal className="bg-white border border-slate-200 rounded-2xl overflow-hidden mb-16">
          <div className="flex flex-wrap items-center justify-between gap-3 px-6 sm:px-8 py-4 bg-slate-50 border-b border-slate-200">
            <p className="text-sm font-semibold text-ink">Ward Consulting lead system</p>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-green-700 bg-green-50 rounded-full px-3 py-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-600" aria-hidden="true" />
              Live on this site
            </span>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-slate-200">
            {liveSteps.map((step, i) => (
              <li key={step.title} className="bg-white p-6">
                <p className="text-xs font-semibold text-accent tabular-nums mb-3">Step {i + 1}</p>
                <h3 className="text-base font-semibold text-ink mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed [overflow-wrap:anywhere]">{step.detail}</p>
              </li>
            ))}
          </ol>
          <div className="px-6 sm:px-8 py-5 bg-slate-50 border-t border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="text-sm text-slate-600 max-w-2xl">
              Built with a Next.js website, Resend for email, and Google Sheets with Apps Script for tracking. For clients, the same pattern is shaped around the tools they already use.
            </p>
            <Link
              href="/#contact"
              className="flex-shrink-0 py-2 text-sm font-semibold text-ink underline underline-offset-4 hover:text-accent"
            >
              Try it: request a consultation →
            </Link>
          </div>
        </Reveal>

        <div id="scenarios" className="mb-8 max-w-2xl scroll-mt-24">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-3">What this can look like in your business</h2>
          <p className="text-slate-600 leading-relaxed">
            These are illustrative scenarios — common situations and practical ways to approach them. They are not client case studies or promised results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {scenarios.map((example, i) => (
            <Reveal
              key={example.business}
              delay={(i % 2) * 60}
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col h-full"
            >
              <div className="flex items-start justify-between gap-3 mb-5">
                <h3 className="text-base font-semibold text-ink leading-snug">{example.business}</h3>
                <span className={`flex-shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full ${kindStyles[example.kind]}`}>
                  {example.kind}
                </span>
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 mb-1.5">The situation</p>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">{example.situation}</p>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 mb-1.5">A practical approach</p>
              <p className="text-sm text-slate-700 leading-relaxed">{example.approach}</p>
              <p className="mt-auto pt-5 text-xs text-slate-500">Illustrative example</p>
            </Reveal>
          ))}
        </div>
    </>
  );
}
