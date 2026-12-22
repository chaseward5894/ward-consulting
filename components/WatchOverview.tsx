"use client";

import { requestPlay } from "@/components/VideoPlayer";
import { featuredVideo } from "@/lib/videos";

// Hero link to the overview video, which now lives in "See it in action" (#work):
// scrolls there and starts it. Without JavaScript it is a plain link to that section.
export default function WatchOverview() {
  return (
    <a
      href="#work"
      onClick={(event) => {
        event.preventDefault();
        requestPlay(featuredVideo.id);
      }}
      className="group inline-flex items-center justify-center sm:justify-start gap-2.5 py-2 text-sm font-semibold text-ink"
    >
      <span className="flex w-8 h-8 items-center justify-center rounded-full bg-ink text-white transition-transform group-hover:scale-105" aria-hidden="true">
        <svg className="w-3 h-3 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5.14v13.72a1 1 0 001.5.86l11-6.86a1 1 0 000-1.72l-11-6.86A1 1 0 008 5.14z" />
        </svg>
      </span>
      <span className="underline underline-offset-4 decoration-slate-300 group-hover:decoration-ink">
        Watch the overview <span className="font-normal text-slate-500 tabular-nums">({featuredVideo.duration})</span>
      </span>
    </a>
  );
}
