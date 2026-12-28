import type { Metadata } from "next";
import { OG_IMAGE, breadcrumbJsonLd, jsonLdString } from "@/lib/schema";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import VideoPlayer from "@/components/VideoPlayer";
import VideoKindBadge from "@/components/VideoKindBadge";
import LeadSystem from "@/components/LeadSystem";
import CrmShowcase from "@/components/CrmShowcase";
import CtaBand from "@/components/CtaBand";
import BookCall from "@/components/BookCall";
import { videos, type VideoKind } from "@/lib/videos";

export const metadata: Metadata = {
  title: "Our Work: AI & Automation Demos | Ward Consulting",
  description:
    "Short videos of the lead capture system running on our website, AI tools connected to everyday business software, and modern websites, each clearly labeled as real or illustrative.",
  alternates: { canonical: "/our-work" },
  openGraph: { images: [OG_IMAGE],
    title: "Our Work | Ward Consulting",
    description: "See AI and automation working: short demo videos with transcripts.",
    url: "/our-work",
    siteName: "Ward Consulting",
    locale: "en_US",
    type: "website",
  },
};

const labels: { kind: VideoKind; meaning: string }[] = [
  { kind: "Real system", meaning: "A system we built that is running today. Any customer details shown are example data." },
  { kind: "Our own website", meaning: "Real footage of a website we designed and built." },
  { kind: "Illustrative example", meaning: "Shows how something could work, using example data. Not a client project or a specific product." },
  { kind: "Brand overview", meaning: "A short promotional video about what we do." },
];

export default function OurWorkPage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd([{ name: "Our Work", path: "/our-work" }])) }} />
        <PageIntro
          title="See AI and automation working"
          intro="Short videos, each under a minute, with sound and on-screen captions. Every one is labeled, so you always know what's a real, running system and what's an illustration."
        >
          <dl className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {labels.map((label) => (
              <div key={label.kind} className="rounded-xl border border-slate-200 bg-surface p-4">
                <dt>
                  <VideoKindBadge kind={label.kind} />
                </dt>
                <dd className="mt-2 text-base sm:text-sm text-slate-600 leading-relaxed">{label.meaning}</dd>
              </div>
            ))}
          </dl>
        </PageIntro>

        {videos.map((video, index) => (
          <section
            key={video.id}
            id={video.id}
            aria-labelledby={`${video.id}-title`}
            className={`py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200 ${index % 2 === 0 ? "bg-surface" : "bg-paper"}`}
          >
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-7">
                <VideoPlayer video={video} sizes="(min-width: 1152px) 640px, (min-width: 1024px) 58vw, 100vw" />
              </div>
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3">
                  <VideoKindBadge kind={video.kind} />
                  <span className="text-sm text-slate-500 tabular-nums">{video.duration}</span>
                </div>
                <h2 id={`${video.id}-title`} className="mt-3 text-2xl font-semibold tracking-tight text-ink">
                  {video.title}
                </h2>
                <p className="mt-3 text-slate-600 leading-relaxed">{video.summary}</p>
                <div className="mt-5 rounded-xl border border-slate-200 bg-paper/60 p-4">
                  <p className="text-sm font-semibold text-ink mb-1.5">What you&apos;re seeing</p>
                  <p className="text-base sm:text-sm text-slate-600 leading-relaxed">{video.whatIsReal}</p>
                </div>
                <details className="mt-4 group">
                  <summary className="cursor-pointer py-3 sm:py-1 text-sm font-semibold text-ink hover:text-accent">Read the transcript</summary>
                  <div className="mt-2 space-y-2 text-base sm:text-sm text-slate-600 leading-relaxed">
                    {video.transcript.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </details>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  <Link href={video.service.href} className="tap py-1 text-sm font-semibold text-accent hover:text-ink">
                    {video.service.label} →
                  </Link>
                  <BookCall
                    where={`our_work_${video.id}`}
                    className="tap inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-ink underline underline-offset-4 hover:text-accent"
                  />
                </div>
              </div>
            </div>
          </section>
        ))}

        <section id="lead-system" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-paper border-t border-slate-200">
          <div className="max-w-6xl mx-auto">
            <LeadSystem />
          </div>
        </section>

        <section id="ward-crm" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-surface border-t border-slate-200">
          <div className="max-w-6xl mx-auto">
            <CrmShowcase />
          </div>
        </section>

        <p className="bg-paper px-4 sm:px-6 lg:px-8 pb-10 text-center text-xs text-slate-500">
          Website footage was recorded in December 2026, so small details may differ from the live site. Product names are trademarks of their respective owners.
        </p>

        <CtaBand title="Want something like this for your business?" />
      </main>
      <Footer />
    </>
  );
}
