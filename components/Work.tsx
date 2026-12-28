import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import VideoPlayer from "@/components/VideoPlayer";
import VideoKindBadge from "@/components/VideoKindBadge";
import { demoVideos, featuredVideo } from "@/lib/videos";

export default function Work() {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-surface border-y border-slate-200" id="work">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          title="Don't just read about what AI and automation can do. See it working."
          intro="Short videos with sound, each under a minute. Every one is labeled so you know what's real and what's an example."
        />

        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-14">
          <div className="lg:col-span-8">
            <VideoPlayer video={featuredVideo} large poster="/videos/overview-preview.jpg" sizes="(min-width: 1152px) 740px, (min-width: 1024px) 66vw, 100vw" />
          </div>
          <div className="lg:col-span-4">
            <VideoKindBadge kind={featuredVideo.kind} />
            <h3 className="mt-3 text-xl font-semibold text-ink">{featuredVideo.title}</h3>
            <p className="mt-2 text-slate-600 leading-relaxed">{featuredVideo.summary}</p>
            <Link
              href="/our-work"
              className="tap mt-5 inline-block py-1 text-sm font-semibold text-ink underline underline-offset-4 hover:text-accent"
            >
              All videos, with transcripts →
            </Link>
          </div>
        </Reveal>

        {/* Phones get the overview only, plus a link: three more videos here made the homepage very long */}
        <Link
          href="/our-work"
          className="md:hidden flex items-center justify-between gap-3 rounded-xl border border-line-strong bg-paper px-5 py-4 text-base font-semibold text-ink"
        >
          More videos: lead capture, AI integrations and websites
          <span aria-hidden="true">→</span>
        </Link>
        <div className="hidden md:grid grid-cols-3 gap-6">
          {demoVideos.map((video, i) => (
            <Reveal key={video.id} delay={i * 70} className="flex flex-col">
              <VideoPlayer video={video} sizes="(min-width: 1152px) 368px, (min-width: 768px) 33vw, 100vw" />
              <div className="mt-4 flex items-center gap-2">
                <VideoKindBadge kind={video.kind} />
              </div>
              <h3 className="mt-2 text-base font-semibold text-ink">{video.shortTitle}</h3>
              <p className="mt-1.5 text-base sm:text-sm text-slate-600 leading-relaxed">{video.summary}</p>
              <Link
                href={video.service.href}
                className="mt-3 inline-block py-1 text-sm font-semibold text-accent hover:text-ink"
              >
                {video.service.label} →
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
