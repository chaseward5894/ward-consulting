import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaBand from "@/components/CtaBand";
import BookCall from "@/components/BookCall";
import OpportunityFinder from "@/components/OpportunityFinder";
import type { LocalPage } from "@/lib/localPages";
import { ORG_ID, SITE_URL, breadcrumbJsonLd, jsonLdString } from "@/lib/schema";

export default function LocalPageView({ page }: { page: LocalPage }) {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.title,
      description: page.metaDescription,
      url: `${SITE_URL}/${page.slug}`,
      provider: { "@type": "ProfessionalService", "@id": ORG_ID, name: "Ward Consulting", url: SITE_URL, telephone: "+1-615-663-9319" },
      areaServed: page.areaServed.map((name) => ({ "@type": "Place", name })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    breadcrumbJsonLd([{ name: page.eyebrow, path: `/${page.slug}` }]),
  ];

  return (
    <>
      <Navbar />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
        <section className="pt-32 sm:pt-36 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-paper">
          <div className="max-w-6xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-5">{page.eyebrow}</p>
            <h1 className="max-w-4xl text-4xl sm:text-5xl font-semibold text-ink leading-[1.1] tracking-tight mb-6">{page.title}</h1>
            <p className="max-w-3xl text-lg text-slate-600 leading-relaxed">{page.intro}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <BookCall
                where={page.finderLocation}
                className="bg-ink hover:bg-slate-800 text-white font-semibold px-7 py-4 rounded-xl text-base text-center transition-colors"
              />
              <a href="#finder" className="bg-surface hover:bg-paper text-ink font-semibold px-7 py-4 rounded-xl text-base text-center border border-slate-300 transition-colors">
                Find your first AI opportunity (2 minutes)
              </a>
            </div>
            {page.towns && (
              <div className="mt-10">
                <h2 className="text-sm font-semibold text-slate-700 mb-3">{page.towns.label}</h2>
                <ul className="flex flex-wrap gap-2">
                  {page.towns.list.map((t) => (
                    <li key={t} className="rounded-full border border-slate-300 bg-surface px-3.5 py-1.5 text-sm text-slate-700">{t}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-surface border-t border-slate-200" aria-labelledby="help-title">
          <div className="max-w-6xl mx-auto">
            <h2 id="help-title" className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-8">{page.helpTitle}</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {page.help.map((h) => (
                <li key={h.title} className="rounded-2xl border border-slate-200 bg-paper p-6 flex flex-col">
                  <h3 className="text-lg font-semibold text-ink mb-2">{h.title}</h3>
                  <p className="text-slate-600 leading-relaxed flex-1">{h.text}</p>
                  <Link href={h.href} className="mt-4 text-sm font-semibold text-accent hover:text-ink">{h.link} →</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-paper border-t border-slate-200">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-6">{page.howTitle}</h2>
              <ol className="space-y-4">
                {page.how.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-accent-soft text-accent text-sm font-semibold flex items-center justify-center" aria-hidden="true">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold text-ink">{s.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed mt-0.5">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-6">Common questions</h2>
              <dl className="space-y-5">
                {page.faqs.map((f) => (
                  <div key={f.q}>
                    <dt className="font-semibold text-ink">{f.q}</dt>
                    <dd className="text-sm text-slate-600 leading-relaxed mt-1">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="finder" className="scroll-mt-20 py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-surface border-t border-slate-200" aria-labelledby="finder-title">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-3">Free · about 2 minutes</p>
              <h2 id="finder-title" className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-4">Find your first AI opportunity</h2>
              <p className="text-slate-600 leading-relaxed">
                A few questions about your business, and you&apos;ll see one practical place to start right away. No name or email needed to see it.
              </p>
              <Link href="/guides/ai-tasks-checklist" className="mt-6 inline-block text-sm font-semibold text-accent hover:text-ink">
                Free checklist: 10 tasks to hand to AI this week →
              </Link>
            </div>
            <div className="lg:col-span-8">
              <OpportunityFinder location={page.finderLocation} />
            </div>
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
