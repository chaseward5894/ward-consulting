"use client";

import { useState } from "react";
import SectionHeader from "@/components/SectionHeader";

const faqs = [
  {
    question: "What does AI consulting actually involve for a small business?",
    answer:
      "It starts with how your business runs today. We look for tasks where AI can save real time — writing, summarizing, answering common questions, organizing information, reporting — recommend tools that fit, set them up, connect them to your existing software where that's supported, and train you and your team to use them well. Where AI isn't the right fit, we'll say so and suggest what is.",
  },
  {
    question: "Can you help set up ChatGPT or Claude for my business?",
    answer:
      "Yes. We help you pick the right plan, set up accounts for you and your team, configure workspace settings, plugins and connectors, and create reusable instructions for your common tasks. Then we train everyone on using it day to day.",
  },
  {
    question: "Can AI connect with software we already use?",
    answer:
      "Often, yes. Many popular tools — such as QuickBooks Online, Google Workspace, Microsoft 365 and common CRMs — offer official connections to AI platforms like ChatGPT and Claude. What's available depends on the specific software, your subscription plan, your region and your account permissions, so we check your setup before recommending anything. Where no official connection exists, we'll tell you whether a custom integration is feasible and worth it.",
  },
  {
    question: "Can you help us choose between different AI platforms?",
    answer:
      "Yes. We compare options against how your business actually works — the software you use, the tasks you want help with, your data and your budget — and give you a plain-English recommendation. The goal is the tool that fits, not the one with the most hype.",
  },
  {
    question: "Do I need to know anything about AI or technology?",
    answer:
      "No. Most of our clients aren't technical, and that's exactly who we're here for. We explain things in plain English, handle the setup, and train you on whatever you'll use day to day.",
  },
  {
    question: "Will you train our employees?",
    answer:
      "Yes. Training can be one-on-one or for your whole team, and covers using the tools for your actual work, writing good instructions, and the ground rules for what information should and shouldn't be shared with AI.",
  },
  {
    question: "How is our business information protected?",
    answer:
      "We connect tools only through official sign-in and authorization methods, never shared passwords. Each tool gets only the access it needs, sensitive actions like sending emails or payments are set up to need your approval where the tool supports it, and accounts are created in your name so you keep ownership and control. We also review each provider's data and privacy settings with you. If your business has specific compliance requirements, tell us up front and we'll be honest about whether we're the right fit.",
  },
  {
    question: "Do we need additional subscriptions?",
    answer:
      "Sometimes. Many AI integrations require a paid plan on the AI platform, the connected software, or both, and the costs are set by those providers. We'll explain exactly what each option needs and what it costs before you sign up for anything — and if a free tool or something you already pay for will do the job, we'll recommend that.",
  },
  {
    question: "Will AI make decisions for our business?",
    answer:
      "No. We set AI tools up to assist — preparing, organizing and drafting — with people reviewing anything consequential. Financial, legal, payroll and customer-facing decisions stay with you and your qualified staff. Our role is technical setup, integration and training; we don't provide legal, accounting, tax or investment advice.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "Every project is scoped individually, so there's no fixed price list. After a free consultation, you'll get a clear scope of work and an upfront quote before anything begins — with no obligation to go ahead. Any third-party software subscriptions are separate and paid directly to the provider.",
  },
  {
    question: "Is everything you build actually AI?",
    answer:
      "No, and we'll always be clear about the difference. Many of the most useful improvements are simple rule-based automations — like sending a confirmation email when a form is submitted. AI tools are useful for things like drafting, summarizing and sorting information. We recommend whichever fits the job.",
  },
  {
    question: "How long does implementation take?",
    answer:
      "It depends on the scope. Setting up a single AI tool or a training session is much quicker than a broader AI implementation. You'll get a realistic timeline along with your quote, before any work starts.",
  },
  {
    question: "What happens after it's set up? Do you offer ongoing support?",
    answer:
      "Every project ends with a walkthrough and simple documentation so you know how things work. Follow-up support is available after delivery, and ongoing retainer arrangements are available on request — useful because AI tools change quickly.",
  },
  {
    question: "Do you only work with businesses in Middle Tennessee?",
    answer:
      "No. Middle Tennessee is home base, and local businesses can meet in person, but most of the work — consultations, AI setup, training and building automations — can be done remotely. If your business is somewhere else, we're still glad to help.",
  },
  {
    question: "Do you still build websites?",
    answer:
      "Yes. We build clean, professional websites and landing pages, including lead forms connected to your follow-up system. A website can be a project on its own or part of a broader engagement.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-paper" id="faq">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <SectionHeader
            eyebrow="FAQ"
            title="Common questions"
            intro="If you don't see your question here, just ask — you'll get a straight answer."
          />
        </div>

        <div className="lg:col-span-8 divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((faq, i) => {
            const open = openIndex === i;
            return (
              <div key={faq.question}>
                <h3>
                  <button
                    onClick={() => setOpenIndex(open ? null : i)}
                    aria-expanded={open}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    className="w-full flex items-center justify-between gap-6 py-5 text-left"
                  >
                    <span className="font-medium text-ink">{faq.question}</span>
                    <svg
                      className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform ${open ? "rotate-45" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 5v14M5 12h14" />
                    </svg>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-button-${i}`}
                  hidden={!open}
                  className="pb-6 pr-10 text-slate-600 leading-relaxed"
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
