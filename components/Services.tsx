import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { aiService, supportingServices } from "@/lib/services";

export default function Services() {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-paper border-t border-slate-200" id="services">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          title="AI first, with the automation and systems to back it up"
          intro="Most of our work is helping businesses adopt AI. When plain automation, a customer system or a new website is the better answer, we build that instead."
        />

        {/* Flagship service */}
        <Reveal className="bg-ink text-white rounded-2xl p-7 sm:p-10 mb-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="mb-4"><span className="inline-block rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-blue-200">Primary service</span></p>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-4">{aiService.name}</h3>
              <p className="text-slate-300 leading-relaxed mb-6">{aiService.outcome}</p>
              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-x-6 gap-y-1">
                <Link href={`/services#${aiService.id}`} className="tap py-1 text-sm font-semibold text-blue-300 underline underline-offset-4 hover:text-white">
                  AI consulting in detail →
                </Link>
                <Link href="/ai-tools" className="tap py-1 text-sm font-semibold text-blue-300 underline underline-offset-4 hover:text-white">
                  AI tools &amp; integrations →
                </Link>
              </div>
            </div>
            <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 content-start">
              {aiService.highlights.map((item, i) => (
                // Phones show the first four, to keep the homepage shorter; /services has the full list
                <li key={item} className={`${i >= 4 ? "max-sm:hidden " : ""}flex gap-3 text-base sm:text-sm text-slate-200`}>
                  <svg className="w-4 h-4 flex-shrink-0 mt-0.5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Supporting services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {supportingServices.map((service, i) => (
            <Reveal
              key={service.id}
              delay={i * 70}
              className="bg-surface border border-slate-200 rounded-2xl p-7 h-full flex flex-col hover:border-slate-300 transition-colors"
            >
              {service.id === "ai-receptionist" && (
                <p className="mb-2"><span className="inline-block rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent">New</span></p>
              )}
              <h3 className="text-lg font-semibold text-ink mb-2">{service.name}</h3>
              <p className="text-base sm:text-sm text-slate-600 leading-relaxed mb-5">{service.outcome}</p>
              {/* The detail list is for larger screens; on phones the one-line outcome and the link are enough */}
              <ul className="hidden sm:block space-y-2 border-t border-slate-100 pt-5 mb-6">
                {service.highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-base sm:text-sm text-slate-700">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-1">
                <Link
                  href={`/services#${service.id}`}
                  className="tap py-1 text-sm font-semibold text-accent hover:text-ink"
                >
                  More on {service.name} →
                </Link>
                {service.id === "ai-receptionist" && (
                  <Link href="/?service=ai-receptionist#contact" className="tap py-1 text-sm font-semibold text-accent hover:text-ink">
                    Ask about receptionist setup →
                  </Link>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
