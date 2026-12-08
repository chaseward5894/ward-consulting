import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";

const aiCapabilities = [
  "AI opportunity and readiness assessments",
  "AI strategy for small businesses",
  "Choosing AI platforms, plugins and subscriptions",
  "Setting up ChatGPT, Claude and other AI platforms",
  "Connecting AI to the software you already use",
  "Configuring plugins, permissions and workflows",
  "ChatGPT, Claude and AI platform training",
  "Practical AI workflows for everyday tasks",
  "AI assistants and business knowledge tools, where appropriate",
  "AI-assisted reporting and operational support",
  "Employee AI education and usage guidelines",
  "Ongoing AI guidance and optimization",
];

const supporting = [
  {
    name: "Business Process Automation",
    summary: "Hand off repetitive, rule-based work so it happens the same way every time.",
    items: [
      "Repetitive administrative task automation",
      "Spreadsheet and reporting workflows",
      "Business notifications and reminders",
      "Moving data between the applications you use",
      "Operational workflow improvements",
      "Connecting existing business systems",
    ],
  },
  {
    name: "Customer & Sales Automation",
    summary: "Respond to every inquiry quickly and stay in touch without extra admin.",
    items: [
      "Lead capture and lead tracking",
      "Automatic customer acknowledgments",
      "Lead follow-up systems",
      "Appointment and inquiry workflows",
      "Google review request systems",
      "Customer communication automation",
    ],
  },
  {
    name: "Websites & Digital Solutions",
    summary: "A credible online presence, connected to the systems behind it.",
    items: [
      "Website design and development",
      "Landing pages",
      "Online lead forms",
      "Website integrations",
      "Custom digital tools and supporting solutions",
    ],
  },
];

function Check({ className = "text-accent" }: { className?: string }) {
  return (
    <svg className={`w-4 h-4 flex-shrink-0 mt-0.5 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}

export default function Services() {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-paper" id="services">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="What we do"
          title="AI consulting first — with the automation, systems and websites to back it up"
          intro="Our core work is helping small businesses understand, adopt and implement AI. When traditional automation, better software or a new website is the right answer instead, we build that too."
        />

        {/* Flagship service */}
        <Reveal className="bg-ink text-white rounded-2xl p-7 sm:p-10 mb-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-300 mb-4">Primary service</p>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-4">AI Consulting &amp; Implementation</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                We help you understand how AI can benefit your specific operations, find the places where it saves real time, recommend the right tools, and put them to work — then make sure you and your team know how to use them.
              </p>
              <p className="text-sm text-slate-400 leading-relaxed mb-5">
                Each of these is assessed and scoped for your business. What&apos;s feasible depends on your tools, your data and your goals, and we&apos;ll be straight with you about it.
              </p>
              <a href="#ai-tools" className="inline-block py-1 text-sm font-semibold text-blue-300 underline underline-offset-4 hover:text-white">
                See AI tools &amp; plugin setup →
              </a>
            </div>
            <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 content-start">
              {aiCapabilities.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-slate-200">
                  <Check className="text-blue-300" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Supporting services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {supporting.map((service, i) => (
            <Reveal
              key={service.name}
              delay={i * 70}
              className={`bg-white border border-slate-200 rounded-2xl p-7 h-full hover:border-slate-300 transition-colors ${
                i === supporting.length - 1 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <h3 className="text-lg font-semibold text-ink mb-2">{service.name}</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">{service.summary}</p>
              <ul className="space-y-2.5 border-t border-slate-100 pt-5">
                {service.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-slate-700">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-sm text-slate-500 max-w-3xl">
          A note on terms: not everything we build is &ldquo;AI.&rdquo; Some of the most useful work is ordinary automation — rules like &ldquo;when a form is submitted, send a confirmation.&rdquo; We use AI where it actually helps, such as drafting, summarizing or sorting information, and we&apos;ll always tell you which is which.
        </p>
      </div>
    </section>
  );
}
