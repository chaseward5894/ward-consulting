import Reveal from "@/components/Reveal";
import BookCall from "@/components/BookCall";

// Product names are examples of tools we can help evaluate and set up. They were
// checked against the providers' own announcements in Dec 2026; availability
// changes, so keep the wording about plans, regions and permissions.

const steps = [
  { title: "Discover", detail: "Find the AI products, plugins and connectors relevant to how you work" },
  { title: "Evaluate", detail: "Compare platforms against your operations, data and budget" },
  { title: "Select", detail: "Choose the plans and tools worth paying for — and skip the rest" },
  { title: "Set up", detail: "Configure ChatGPT, Claude or other supported platforms for your team" },
  { title: "Connect", detail: "Link your existing software through official, approved integrations" },
  { title: "Configure", detail: "Set plugins, permissions and approval steps deliberately" },
  { title: "Customize", detail: "Shape instructions, skills and workflows to your processes" },
  { title: "Train", detail: "Show owners and employees how to use it well, and safely" },
  { title: "Test & support", detail: "Check it works with real tasks, then keep it working" },
];

const areas = [
  {
    name: "Accounting & finance",
    tools: "QuickBooks connectors for Claude and ChatGPT, ChatGPT for Accounting",
    items: ["AI-assisted reports and invoices", "Reconciliation preparation", "Operational and cash-flow analysis"],
    example:
      "Ask in plain English which invoices are overdue and draft the reminders — then review them before anything is sent.",
  },
  {
    name: "Business operations",
    tools: "Claude for Small Business, ChatGPT business plugins, Google Workspace, Microsoft 365",
    items: ["Email, calendar and document assistance", "Business reporting", "Everyday admin workflows"],
    example: "Turn a week of emails and shared documents into a one-page summary of what needs your attention.",
  },
  {
    name: "Sales & customer management",
    tools: "CRM connectors such as HubSpot, plus your inbox and calendar",
    items: ["AI-assisted CRM workflows", "Customer inquiry management", "Lead research and organization", "Follow-up support"],
    example: "Have new inquiries summarized and sorted each morning, with suggested replies ready for you to approve.",
  },
  {
    name: "Professional services",
    tools: "Document, e-signature and knowledge tools your firm already uses",
    items: [
      "AI-assisted document organization",
      "Contract organization and admin support",
      "Knowledge search and research assistance",
      "Workflow tools for authorized professionals",
    ],
    example: "Find the right clause, file or past answer in seconds instead of digging through folders.",
  },
  {
    name: "Phone calls",
    tools: "AI voice platforms, connected to your calendar, inbox or CRM where supported",
    items: [
      "AI phone receptionist setup",
      "Answering common questions after hours",
      "Caller details and call summaries",
      "Transfers to a person when needed",
    ],
    example: "A caller asks about your hours at 8 p.m., gets an answer, and you get a summary with their number in the morning.",
  },
  {
    name: "Custom AI workflows & agents",
    tools: "Reusable instructions, skills, scheduled AI tasks and supported third-party apps",
    items: [
      "Reusable AI instructions and skills",
      "AI agents that check for work and prepare it for your approval",
      "Connecting supported third-party apps",
      "Workflows fitted to your existing processes",
      "Custom integrations where technically feasible",
    ],
    example: "Turn the way you write a quote into a reusable skill that drafts one from a few job details.",
  },
];

const safeguards = [
  "Official sign-in and connection methods only — no shared passwords",
  "Least-privilege permissions: tools get only the access a task needs",
  "Your approval before sensitive actions like sending, posting or payments",
  "Accounts set up in your name, so you keep ownership and control",
];

export default function AITools() {
  return (
    <section className="pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-paper" id="ai-tools">
      <div className="max-w-6xl mx-auto">

        {/* Hands-on steps */}
        <Reveal className="mb-14">
          <h2 className="text-xl font-semibold text-ink mb-4">Hands-on, from choosing tools to keeping them working</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
            {steps.map((step, i) => (
              <li key={step.title} className="bg-surface p-5 flex gap-4">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-surface border border-slate-300 text-xs font-semibold text-slate-600 flex items-center justify-center tabular-nums">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-ink">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-snug">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* What it can do, by area */}
        <div className="mb-6 max-w-2xl">
          <h2 className="text-xl font-semibold text-ink mb-2">What connected AI can look like</h2>
          <p className="text-slate-600 leading-relaxed">
            A few examples of tools available today and what a small business could do with them. Which integrations you can use depends on your software, your plan, your region and your account permissions.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {areas.map((area, i) => (
            <Reveal
              key={area.name}
              delay={(i % 3) * 60}
              className="bg-surface border border-slate-200 rounded-2xl p-6 flex flex-col h-full"
            >
              <h3 className="text-base font-semibold text-ink mb-1">{area.name}</h3>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">Examples: {area.tools}</p>
              <ul className="space-y-2 mb-5">
                {area.items.map((item) => (
                  <li key={item} className="flex gap-3 text-base sm:text-sm text-slate-700">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-auto text-sm text-ink leading-relaxed border-t border-slate-200 pt-4">
                <span className="font-semibold">For example: </span>
                {area.example}
              </p>
            </Reveal>
          ))}
          <Reveal delay={120} className="rounded-2xl p-6 flex flex-col justify-between h-full border border-dashed border-slate-300">
            <div>
              <h3 className="text-base font-semibold text-ink mb-2">Not sure what&apos;s possible?</h3>
              <p className="text-base sm:text-sm text-slate-600 leading-relaxed">
                Tell us which software you use today. We&apos;ll find out what can connect to AI, what it would cost to run, and whether it&apos;s worth it.
              </p>
            </div>
            <BookCall
              where="ai_tools_card"
              fallback
              className="mt-6 inline-flex items-center justify-center gap-2 bg-ink hover:bg-slate-800 text-white font-semibold px-5 py-3 rounded-xl text-sm text-center transition-colors"
            />
          </Reveal>
        </div>

        {/* Security and boundaries */}
        <Reveal className="bg-ink text-white rounded-2xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-semibold tracking-tight mb-4">AI that assists. People who decide.</h2>
            <p className="text-slate-300 leading-relaxed">
              AI tools prepare, organize and draft. Consequential financial, legal, payroll and customer-facing decisions stay with you and your qualified staff, with review built into the workflow.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ul className="space-y-3 mb-6">
              {safeguards.map((item) => (
                <li key={item} className="flex gap-3 text-base sm:text-sm text-slate-200">
                  <svg className="w-4 h-4 flex-shrink-0 mt-0.5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-sm text-slate-400 leading-relaxed">
              Our role is technical: configuration, integration, workflow implementation and training. We don&apos;t provide legal, accounting, tax or investment advice.
            </p>
          </div>
        </Reveal>

        <p className="mt-6 text-xs text-slate-500 leading-relaxed max-w-4xl">
          ChatGPT, Claude, QuickBooks, HubSpot, Google Workspace, Microsoft 365 and other product names are trademarks of their respective owners and are used only to describe tools we can help you evaluate and set up. Ward Consulting is independent and is not certified by, partnered with or endorsed by OpenAI, Anthropic, Intuit or any other provider. Features, plans and availability are set by each provider and may change.
        </p>
      </div>
    </section>
  );
}
