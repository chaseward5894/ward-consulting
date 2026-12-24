import type { Metadata } from "next";
import { OG_IMAGE, breadcrumbJsonLd, jsonLdString } from "@/lib/schema";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OpportunityFinder from "@/components/OpportunityFinder";

export const metadata: Metadata = {
  title: "AI Opportunity Finder: A Free 2-Minute Check for Small Businesses | Ward Consulting",
  description:
    "Answer seven quick questions about how your business runs and see one practical AI or automation opportunity right away: how it would work, the tools involved, what still needs a person and how complex it is.",
  alternates: { canonical: "/ai-opportunity-finder" },
  openGraph: { images: [OG_IMAGE],
    title: "AI Opportunity Finder | Ward Consulting",
    description: "Seven quick questions, one practical AI opportunity for your business. Free, and you see the result right away.",
    url: "/ai-opportunity-finder",
    siteName: "Ward Consulting",
    locale: "en_US",
    type: "website",
  },
};

const notes = [
  { title: "You see the result first", text: "No name or email needed to see it. You can email yourself a copy afterward if you want one." },
  { title: "Built on fixed rules", text: "The same answers always give the same result. Nothing you enter is sent to an AI tool, and we don't look up your business." },
  { title: "Honest about numbers", text: "Any estimate uses only the hours you give us, with the assumption written next to it. No dollar promises." },
];

export default function FinderPage() {
  return (
    <>
      <Navbar />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd([{ name: "AI Opportunity Finder", path: "/ai-opportunity-finder" }])) }} />
        <section className="pt-32 sm:pt-36 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-paper">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-5">Free · about 2 minutes</p>
              <h1 className="text-4xl sm:text-5xl font-semibold text-ink leading-[1.1] tracking-tight mb-6">AI Opportunity Finder</h1>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                Seven quick questions about how your business runs. You&apos;ll get one practical place to start with AI or automation, how it
                would work, and what it would take.
              </p>
              <ul className="space-y-5">
                {notes.map((n) => (
                  <li key={n.title}>
                    <p className="text-sm font-semibold text-ink">{n.title}</p>
                    <p className="text-sm text-slate-600 leading-relaxed mt-1">{n.text}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-sm text-slate-600">
                Rather just talk?{" "}
                <Link href="/#contact" className="font-semibold text-accent hover:text-ink underline underline-offset-4">
                  Request a free consultation
                </Link>{" "}
                or call{" "}
                <a href="tel:6156639319" className="font-semibold text-ink underline underline-offset-4 whitespace-nowrap">
                  (615) 663-9319
                </a>
                .
              </p>
            </div>
            <div className="lg:col-span-8">
              <OpportunityFinder />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
