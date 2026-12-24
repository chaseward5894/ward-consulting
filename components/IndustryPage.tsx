import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaBand from "@/components/CtaBand";
import BookCall from "@/components/BookCall";
import OpportunityFinder from "@/components/OpportunityFinder";
import type { Industry } from "@/lib/industries";
import { ORG_ID, SITE_URL, breadcrumbJsonLd, jsonLdString } from "@/lib/schema";

export default function IndustryPage({ page }: { page: Industry }) {
  // Pages not tied to one business type (e.g. QuickBooks) leave finderIndustry empty so the quiz asks for it.
  const tag = page.finderIndustry || page.slug;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.title,
      serviceType: page.eyebrow,
      description: page.metaDescription,
      url: `${SITE_URL}/${page.slug}`,
      provider: { "@type": "ProfessionalService", "@id": ORG_ID, name: "Ward Consulting", url: SITE_URL },
      areaServed: [
        { "@type": "AdministrativeArea", name: "Middle Tennessee" },
        { "@type": "Country", name: "United States" },
      ],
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
            <p className="max-w-3xl mt-4 text-sm text-slate-500 leading-relaxed">
              <span className="font-semibold text-slate-700">Who this is for: </span>
              {page.whoFor}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a href="#finder" className="bg-ink hover:bg-slate-800 text-white font-semibold px-7 py-4 rounded-xl text-base text-center transition-colors">
                Find your first AI opportunity (2 minutes)
              </a>
              <BookCall
                where={`industry_${tag}`}
                className="bg-surface hover:bg-paper text-ink font-semibold px-7 py-4 rounded-xl text-base text-center border border-slate-300 transition-colors"
              />
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-surface border-t border-slate-200" aria-labelledby="hours-title">
          <div className="max-w-6xl mx-auto">
            <h2 id="hours-title" className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-8">Where the hours usually go</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {page.processes.map((p) => (
                <li key={p.title} className="rounded-2xl border border-slate-200 bg-paper p-6">
                  <h3 className="text-base font-semibold text-ink mb-1.5">{p.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-paper border-t border-slate-200" aria-labelledby="opps-title">
          <div className="max-w-6xl mx-auto">
            <h2 id="opps-title" className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-3">Where AI and automation realistically help</h2>
            <p className="max-w-3xl text-slate-600 leading-relaxed mb-8">Each idea comes with what it won&apos;t do. We&apos;d rather you know the limits before the first call.</p>
            <ul className="space-y-4">
              {page.opportunities.map((o) => (
                <li key={o.title} className="rounded-2xl border border-slate-200 bg-surface p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
                  <div className="lg:col-span-4">
                    <h3 className="text-lg font-semibold text-ink">{o.title}</h3>
                    <Link href={o.service.href} className="mt-2 inline-block text-sm font-semibold text-accent hover:text-ink">
                      {o.service.label} →
                    </Link>
                  </div>
                  <div className="lg:col-span-8 space-y-3">
                    <p className="text-slate-700 leading-relaxed">{o.how}</p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      <span className="font-semibold text-slate-700">What it won&apos;t do: </span>
                      {o.limit}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-surface border-t border-slate-200">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-6">The practical limits</h2>
              <ul className="space-y-3">
                {page.limits.map((l) => (
                  <li key={l} className="flex gap-3 text-slate-700 leading-relaxed">
                    <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
                    {l}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-6">What working together looks like</h2>
              <ol className="space-y-4">
                {page.start.map((s, i) => (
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
          </div>
        </section>

        <section id="finder" className="scroll-mt-20 py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-paper border-t border-slate-200" aria-labelledby="finder-title">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-3">Free · about 2 minutes</p>
              <h2 id="finder-title" className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-4">Find your first AI opportunity</h2>
              <p className="text-slate-600 leading-relaxed">
                A few questions about your business, and you&apos;ll see one practical place to start right away. No name or email needed to see it.
              </p>
              <ul className="mt-8 space-y-2">
                {page.guides.map((g) => (
                  <li key={g.href}>
                    <Link href={g.href} className="text-sm font-semibold text-accent hover:text-ink">
                      Guide: {g.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-8">
              <OpportunityFinder initialIndustry={page.finderIndustry} location={`industry_${tag}`} />
            </div>
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
