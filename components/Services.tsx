import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";

const services = [
  {
    name: "AI Consulting & Training",
    summary:
      "Find out where AI can genuinely help your business, then learn to use it with confidence.",
    items: [
      "Business workflow assessments and AI opportunity identification",
      "Recommendations for practical, low-risk AI adoption",
      "ChatGPT and business AI tool education",
      "Employee training and hands-on implementation guidance",
    ],
  },
  {
    name: "Business Process Automation",
    summary:
      "Hand off the repetitive, rule-based work so it happens the same way every time.",
    items: [
      "Repetitive task automation",
      "Notifications, reminders and operational workflows",
      "Spreadsheet and reporting automation",
      "Connecting the tools you already use, where technically feasible",
    ],
  },
  {
    name: "Customer & Sales Automation",
    summary:
      "Respond to every inquiry quickly and stay in front of customers without extra admin work.",
    items: [
      "Lead capture and tracking",
      "Automatic customer acknowledgments",
      "Follow-up reminders",
      "Google review requests",
      "Customer communication workflows",
    ],
  },
  {
    name: "Websites & Digital Solutions",
    summary:
      "A clean, credible online presence that connects to the systems behind it.",
    items: [
      "Professional websites and landing pages",
      "Lead forms",
      "Website integrations",
      "Custom digital solutions within our capabilities",
    ],
  },
];

export default function Services() {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-paper" id="services">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Our services"
          title="Four ways we help"
          intro="Every business is different, so we don't force you into a package. These are the areas we consult on and build in — the right mix depends on what your business actually needs."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((service, i) => (
            <Reveal
              key={service.name}
              delay={(i % 2) * 80}
              className="bg-white border border-slate-200 rounded-2xl p-7 sm:p-8 h-full hover:border-slate-300 transition-colors"
            >
              <h3 className="text-xl font-semibold text-ink mb-2">{service.name}</h3>
              <p className="text-slate-600 leading-relaxed mb-6">{service.summary}</p>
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
          A note on terms: not everything we build is &ldquo;AI.&rdquo; Much of the most useful work is ordinary automation — rules like &ldquo;when a form is submitted, send a confirmation.&rdquo; We use AI tools where they actually help, such as drafting, summarizing or sorting information, and we&apos;ll always tell you which is which.
        </p>
      </div>
    </section>
  );
}
