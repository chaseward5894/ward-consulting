"use client";

import Image from "next/image";
import { requestPlay } from "@/components/VideoPlayer";
import { featuredVideo } from "@/lib/videos";

// Hero preview: jumps to the featured video in "See it in action" and starts it.
// Without JavaScript it is a plain link to that section.
export default function WatchOverview() {
  return (
    <a
      href="#work"
      onClick={(event) => {
        event.preventDefault();
        requestPlay(featuredVideo.id);
      }}
      className="group block bg-white border border-slate-200 rounded-2xl p-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-12px_rgba(15,23,42,0.18)]"
    >
      <span className="relative block aspect-video overflow-hidden rounded-xl bg-ink">
        <Image
          src="/videos/overview-preview.jpg"
          alt="Still from the Ward Consulting overview video: an AI assistant drafting payment reminders for a person to approve"
          fill
          priority
          sizes="(min-width: 1152px) 440px, (min-width: 1024px) 40vw, 100vw"
          className="object-cover"
        />
        <span
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex w-16 h-16 items-center justify-center rounded-full bg-white/95 text-ink shadow-lg transition-transform group-hover:scale-105"
          aria-hidden="true"
        >
          <svg className="w-7 h-7 ml-1" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5.14v13.72a1 1 0 001.5.86l11-6.86a1 1 0 000-1.72l-11-6.86A1 1 0 008 5.14z" />
          </svg>
        </span>
      </span>
      <span className="flex items-center justify-between gap-4 px-2.5 pt-3 pb-1.5">
        <span>
          <span className="block text-sm font-semibold text-ink">Watch the overview</span>
          <span className="block text-sm text-slate-500">What we do, in under a minute</span>
        </span>
        <span className="text-sm font-medium tabular-nums text-slate-500">{featuredVideo.duration}</span>
      </span>
    </a>
  );
}
