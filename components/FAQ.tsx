"use client";

import { useState } from "react";
import SectionHeader from "@/components/SectionHeader";
import type { Faq } from "@/lib/faqs";
import { faqJsonLd, jsonLdString } from "@/lib/schema";

type Props = {
  faqs: Faq[];
  id?: string;
  eyebrow?: string;
  title?: string;
  background?: string;
};

export default function FAQ({
  faqs,
  id = "faq",
  eyebrow = "FAQ",
  title = "Common questions",
  background = "bg-paper",
}: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className={`py-20 sm:py-24 px-4 sm:px-6 lg:px-8 ${background}`} id={id}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd(faqs)) }} />
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <SectionHeader
            eyebrow={eyebrow}
            title={title}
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
                    aria-controls={`${id}-panel-${i}`}
                    id={`${id}-button-${i}`}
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
                  id={`${id}-panel-${i}`}
                  role="region"
                  aria-labelledby={`${id}-button-${i}`}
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
