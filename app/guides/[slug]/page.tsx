import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaBand from "@/components/CtaBand";
import { type Block, guideBySlug, guides } from "@/lib/guides";
import { OG_IMAGE, ORG_ID, SITE_URL, breadcrumbJsonLd, jsonLdString } from "@/lib/schema";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = guideBySlug((await params).slug);
  if (!g) return {};
  return {
    title: g.metaTitle,
    description: g.metaDescription,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: { images: [OG_IMAGE], title: g.title, description: g.metaDescription, url: `/guides/${g.slug}`, siteName: "Ward Consulting", locale: "en_US", type: "article" },
  };
}

// Guide text can link to other pages on this site with [words](/path)
const LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

function rich(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <Link key={m.index} href={m[2]} className="font-medium text-accent underline underline-offset-2 hover:text-ink">
        {m[1]}
      </Link>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.length === 1 ? parts[0] : parts;
}

// Heading ids for the "On this page" list
function anchor(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function render(b: Block, i: number) {
  switch (b.type) {
    case "h2":
      return <h2 key={i} id={anchor(b.text)} className="scroll-mt-24 text-2xl font-semibold tracking-tight text-ink mt-12 mb-4">{b.text}</h2>;
    case "h3":
      return <h3 key={i} className="text-lg font-semibold text-ink mt-8 mb-3">{b.text}</h3>;
    case "p":
      return <p key={i} className="text-slate-700 leading-relaxed mb-4">{rich(b.text)}</p>;
    case "ul":
      return (
        <ul key={i} className="list-disc pl-6 space-y-2 text-slate-700 leading-relaxed mb-5">
          {b.items.map((x) => <li key={x}>{rich(x)}</li>)}
        </ul>
      );
    case "ol":
      return (
        <ol key={i} className="list-decimal pl-6 space-y-2 text-slate-700 leading-relaxed mb-5">
          {b.items.map((x) => <li key={x}>{rich(x)}</li>)}
        </ol>
      );
    case "note":
      return <p key={i} className="rounded-xl border border-slate-200 bg-surface p-5 text-slate-700 leading-relaxed my-6">{rich(b.text)}</p>;
    case "table":
      return (
        <div key={i} className="my-6 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-base sm:text-sm text-left">
            <caption className="caption-bottom text-xs text-slate-500 p-3 text-left">{b.caption}</caption>
            <thead className="bg-surface text-ink">
              <tr>{b.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {b.rows.map((r, ri) => (
                <tr key={ri}>{r.map((c, ci) => <td key={ci} className="px-4 py-3 text-slate-700 align-top">{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = guideBySlug((await params).slug);
  if (!g) notFound();
  const others = guides.filter((x) => x.slug !== g.slug);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.title,
      description: g.description,
      datePublished: g.updated,
      dateModified: g.updated,
      image: `${SITE_URL}/opengraph-image.png`,
      author: { "@type": "Organization", "@id": ORG_ID, name: "Ward Consulting", url: SITE_URL },
      publisher: { "@type": "Organization", "@id": ORG_ID, name: "Ward Consulting", logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.png` } },
      mainEntityOfPage: `${SITE_URL}/guides/${g.slug}`,
    },
    breadcrumbJsonLd([{ name: "Guides", path: "/guides" }, { name: g.title, path: `/guides/${g.slug}` }]),
  ];
  const toc = g.body.filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2");
  const finderHref = g.finderIndustry ? `/ai-opportunity-finder?industry=${g.finderIndustry}` : "/ai-opportunity-finder";
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
        <article className="pt-32 sm:pt-36 pb-16 px-4 sm:px-6 lg:px-8 bg-paper">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm text-slate-500 mb-5">
              <Link href="/guides" className="tap font-semibold text-accent hover:text-ink">Guides</Link> · {g.readMinutes} min read · Facts checked{" "}
              {new Date(g.updated + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </p>
            <h1 className="text-4xl sm:text-5xl font-semibold text-ink leading-[1.1] tracking-tight mb-8">{g.title}</h1>
            <div className="rounded-2xl bg-surface border border-slate-200 p-6 sm:p-7 mb-4">
              <h2 className="text-base font-semibold text-ink mb-3">The short version</h2>
              <ul className="space-y-2">
                {g.summary.map((s) => (
                  <li key={s} className="flex gap-3 text-slate-800 leading-relaxed">
                    <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
                    <span>{rich(s)}</span>
                  </li>
                ))}
              </ul>
            </div>
            {toc.length >= 4 && (
              <nav aria-labelledby="toc-title" className="mb-6 rounded-2xl border border-slate-200 p-6 sm:p-7">
                <h2 id="toc-title" className="text-base font-semibold text-ink mb-2">On this page</h2>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 text-base sm:text-sm">
                  {toc.map((h) => (
                    <li key={h.text}>
                      <a href={`#${anchor(h.text)}`} className="tap py-1 text-accent hover:text-ink underline underline-offset-2">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            {g.download && (
              <a
                href={g.download.href}
                download
                className="inline-flex items-center gap-2 bg-ink hover:bg-slate-800 text-white font-semibold px-6 py-3.5 rounded-xl text-sm transition-colors mb-6"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
                </svg>
                {g.download.label}
              </a>
            )}
            {g.body.map(render)}

            <div className="mt-12 rounded-2xl bg-ink text-white p-6 sm:p-8">
              <h2 className="text-xl font-semibold mb-2">See where your business could start</h2>
              <p className="text-slate-300 leading-relaxed mb-5">Seven quick questions, one practical recommendation, shown right away. No name or email needed.</p>
              <Link href={finderHref} className="inline-block bg-surface hover:bg-paper text-ink font-semibold px-6 py-3.5 rounded-xl text-sm transition-colors">
                Try the AI Opportunity Finder
              </Link>
            </div>

            {g.sources.length > 0 && (
              <section className="mt-12" aria-labelledby="sources">
                <h2 id="sources" className="text-base font-semibold text-ink mb-3">Sources</h2>
                <ul className="space-y-1.5 text-sm">
                  {g.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="tap py-0.5 text-slate-700 underline underline-offset-2 hover:text-ink">{s.label}</a>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-slate-500">Prices and rules change. We check the figures on this page against the sources above and update the date at the top when we do. Ward Consulting isn&apos;t affiliated with any company named here.</p>
              </section>
            )}

            <section className="mt-12 border-t border-slate-200 pt-8" aria-labelledby="more">
              <h2 id="more" className="text-lg font-semibold text-ink mb-3">More guides</h2>
              <ul className="space-y-2">
                {others.map((o) => (
                  <li key={o.slug}><Link href={`/guides/${o.slug}`} className="tap py-1 font-semibold text-accent hover:text-ink">{o.title} →</Link></li>
                ))}
              </ul>
            </section>
          </div>
        </article>
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
