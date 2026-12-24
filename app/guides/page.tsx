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
  description: "Practical guides for small business owners: what AI implementation costs, how to pick your first workflow to automate, and what an AI phone receptionist can really do.",
  alternates: { canonical: "/guides" },
  openGraph: { images: [OG_IMAGE], title: "AI Guides for Small Businesses | Ward Consulting", description: "Plain-English guides with honest numbers and their sources.", url: "/guides", siteName: "Ward Consulting", locale: "en_US", type: "website" },
};

export default function GuidesPage() {
  return (
    <>
      <Navbar />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd([{ name: "Guides", path: "/guides" }])) }} />
        <PageIntro
          eyebrow="Guides"
          title="Plain-English guides to AI for small businesses"
          intro="What it costs, where to start and what the tools can really do, with the limits included and every price linked to its source."
        />
        <section className="pb-20 px-4 sm:px-6 lg:px-8 bg-paper">
          <ul className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
            {guides.map((g) => (
              <li key={g.slug} className="rounded-2xl border border-slate-200 bg-surface p-7 flex flex-col">
                <p className="text-xs text-slate-500 mb-3">{g.readMinutes} min read</p>
                <h2 className="text-lg font-semibold text-ink leading-snug">
                  <Link href={`/guides/${g.slug}`} className="hover:text-accent">{g.title}</Link>
                </h2>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed flex-1">{g.description}</p>
                <Link href={`/guides/${g.slug}`} className="mt-5 text-sm font-semibold text-accent hover:text-ink" aria-hidden="true" tabIndex={-1}>Read the guide →</Link>
              </li>
            ))}
          </ul>
        </section>
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
