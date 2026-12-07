"use client";

import { useState } from "react";
import SectionHeader from "@/components/SectionHeader";

const faqs = [
  {
    question: "How much does it cost?",
    answer:
      "It depends on the project. A few common setups have fixed prices — Automation Setup is $300, a Landing Page is $400, and both together are $600. AI consulting, assessments, training and custom work are quoted individually once we understand what you need. The first consultation is free.",
  },
  {
    question: "Do I need to know anything about AI or technology?",
    answer:
      "No. Most of our clients aren't technical, and that's exactly who we're here for. We explain things in plain English, handle the setup, and train you on whatever you'll use day to day.",
  },
  {
    question: "Is everything you build actually AI?",
    answer:
      "No, and we'll always be clear about the difference. Many of the most useful improvements are simple rule-based automations — like sending a confirmation email when a form is submitted. AI tools are useful for things like drafting, summarizing and sorting information. We recommend whichever fits the job.",
  },
  {
    question: "Is my business and customer information secure?",
    answer:
      "We use established tools from reputable providers, set accounts up in your name so you own them, and only request the access a project needs. For AI tools, we help you set clear rules about what information should never be entered. If your business has specific compliance requirements, tell us up front and we'll be honest about whether we're the right fit.",
  },
  {
    question: "How long does implementation take?",
    answer:
      "Starter setups like lead response automation are usually finished within about a week of our first call. Larger automation, training or custom projects vary, and we'll give you a realistic timeline before starting.",
  },
  {
    question: "What happens after it's set up? Do you offer ongoing support?",
    answer:
      "Every project ends with a walkthrough and simple documentation so you know how things work. Follow-up support is available after delivery, and ongoing retainer arrangements are available on request.",
  },
  {
    question: "Will this work with the tools I already use?",
    answer:
      "Often, yes. We prefer to build around what you already have — like Google Workspace, your current website or your existing forms — rather than asking you to switch. Whether two specific tools can be connected depends on what those tools allow, and we'll tell you honestly if something isn't feasible.",
  },
  {
    question: "Do you only work with businesses in Middle Tennessee?",
    answer:
      "No. Middle Tennessee is home base, and local businesses can meet in person, but most of the work — consultations, training and building automations — can be done remotely. If your business is somewhere else, we're still glad to help.",
  },
  {
    question: "Do you still build websites?",
    answer:
      "Yes. We build clean, professional websites and landing pages with lead forms connected to your follow-up system. A website can be a project on its own or part of a broader engagement.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-slate-200" id="faq">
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
