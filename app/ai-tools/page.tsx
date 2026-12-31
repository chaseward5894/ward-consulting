import type { Metadata } from "next";
import { OG_IMAGE, breadcrumbJsonLd, jsonLdString } from "@/lib/schema";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import AITools from "@/components/AITools";
import VideoPlayer from "@/components/VideoPlayer";
import VideoKindBadge from "@/components/VideoKindBadge";
import FAQ from "@/components/FAQ";
import CtaBand from "@/components/CtaBand";
import { aiToolsFaqs } from "@/lib/faqs";
import { videos } from "@/lib/videos";

export const metadata: Metadata = {
  title: "AI Tools, Plugins & Integrations for Small Businesses | Ward Consulting",
  description:
    "Help choosing and setting up ChatGPT, Claude and other AI tools, connecting them to QuickBooks, Google Workspace or Microsoft 365, and training your team.",
  alternates: { canonical: "/ai-tools" },
  openGraph: { images: [OG_IMAGE],
    title: "AI Tools, Plugins & Integrations | Ward Consulting",
    description: "Choose the right AI tools, connect them to the software you already use, and put them to work safely.",
    url: "/ai-tools",
    siteName: "Ward Consulting",
    locale: "en_US",
    type: "website",
  },
};

const aiVideo = videos.find((video) => video.id === "ai-integrations")!;

export default function AIToolsPage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd([{ name: "AI Tools", path: "/ai-tools" }])) }} />
        <PageIntro
          title="The right AI tools, connected to the software you already use"
          intro="AI tools get more capable every month. We help you work out which ones are worth it for your business, set them up securely, connect them to your existing software, and train your team to use them well."
        >
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <VideoPlayer video={aiVideo} sizes="(min-width: 1152px) 640px, (min-width: 1024px) 58vw, 100vw" />
            </div>
            <div className="lg:col-span-5">
              <VideoKindBadge kind={aiVideo.kind} />
              <p className="mt-3 text-slate-600 leading-relaxed">{aiVideo.summary}</p>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">{aiVideo.whatIsReal}</p>
            </div>
          </div>
        </PageIntro>
        <AITools />
        <FAQ
          faqs={aiToolsFaqs}
          id="ai-faq"
          title="Questions about AI tools"
          background="bg-surface border-t border-slate-200"
        />
        <CtaBand
          title="Find out what your software can connect to"
          text="Tell us which tools you use today. We'll find out what can connect to AI, what it would cost to run, and whether it's worth it. The consultation is free."
        />
      </main>
      <Footer />
    </>
  );
}
