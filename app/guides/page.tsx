import type { Metadata } from "next";
import { OG_IMAGE, breadcrumbJsonLd, jsonLdString } from "@/lib/schema";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import CtaBand from "@/components/CtaBand";
import { guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Plain-English AI Guides for Small Businesses | Ward Consulting",
  description: "Plain-English AI guides for small business owners: where to start, what it costs, choosing and safely using ChatGPT or Claude, connecting QuickBooks, writing quotes, and AI for trade businesses.",
  alternates: { canonical: "/guides" },
  openGraph: { images: [OG_IMAGE], title: "AI Guides for Small Businesses | Ward Consulting", description: "Plain-English guides with honest numbers and their sources.", url: "/guides", siteName: "Ward Consulting", locale: "en_US", type: "website" },
};

// Grouped so the list is easy to scan. A guide not listed here still shows, under "More guides".
const groups: { title: string; slugs: string[] }[] = [
  { title: "Getting started", slugs: ["first-workflow-to-automate", "ai-tasks-checklist", "ai-implementation-cost"] },
  { title: "Using ChatGPT and Claude", slugs: ["chatgpt-vs-claude-small-business", "is-it-safe-to-use-chatgpt-claude-business", "chatgpt-quotes-and-estimates", "connect-claude-to-quickbooks"] },
  { title: "For trade and home service businesses", slugs: ["ai-for-hvac-and-plumbing", "ai-phone-receptionist"] },
];

export default function GuidesPage() {
  const grouped = new Set(groups.flatMap((g) => g.slugs));
  const sections = [
    ...groups.map((g) => ({ title: g.title, items: g.slugs.map((slug) => guides.find((x) => x.slug === slug)).filter((x) => x !== undefined) })),
    { title: "More guides", items: guides.filter((x) => !grouped.has(x.slug)) },
  ].filter((section) => section.items.length > 0);
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd([{ name: "Guides", path: "/guides" }])) }} />
        <PageIntro
          title="Plain-English guides to AI for small businesses"
          intro="What it costs, where to start and what the tools can really do, with the limits included and every price linked to its source."
        />
        <div className="pb-20 px-4 sm:px-6 lg:px-8 bg-paper">
          <div className="max-w-6xl mx-auto space-y-14">
            {sections.map((section) => (
              <section key={section.title} aria-labelledby={`group-${section.title}`}>
                <h2 id={`group-${section.title}`} className="text-xl sm:text-2xl font-semibold tracking-tight text-ink mb-5">
                  {section.title}
                </h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {section.items.map((g) => (
                    <li key={g.slug} className="relative rounded-2xl border border-slate-200 bg-surface p-7 flex flex-col hover:border-slate-400 transition-colors">
                      <p className="text-sm text-slate-500 mb-3">{g.readMinutes} min read</p>
                      <h3 className="text-lg font-semibold text-ink leading-snug">
                        {/* The whole card is the link; the title names it for screen readers */}
                        <Link href={`/guides/${g.slug}`} className="after:absolute after:inset-0 after:rounded-2xl hover:text-accent">
                          {g.title}
                        </Link>
                      </h3>
                      <p className="mt-3 text-base sm:text-sm text-slate-600 leading-relaxed flex-1">{g.description}</p>
                      <p className="mt-5 text-sm font-semibold text-accent" aria-hidden="true">Read the guide →</p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
