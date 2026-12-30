"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { PlayableVideo } from "@/lib/videos";

export const PLAY_EVENT = "wc:play-video";

// Asks a VideoPlayer elsewhere on the page to scroll into view and start.
export function requestPlay(id: string) {
  window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: id }));
}

type Props = {
  video: PlayableVideo;
  sizes: string;
  large?: boolean;
  vertical?: boolean; // 9:16 short versions
  poster?: string; // overrides video.poster (the homepage uses the overview's original hero still)
};

// Shows only a lightweight poster until the visitor presses play: no video bytes
// are downloaded before that, nothing autoplays, and sound only starts on request.
export default function VideoPlayer({ video, sizes, large = false, vertical = false, poster = video.poster }: Props) {
  const [started, setStarted] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const onRequest = (event: Event) => {
      if ((event as CustomEvent<string>).detail !== video.id) return;
      wrapper.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      if (player.current) void player.current.play().catch(() => {});
      else setStarted(true);
    };
    window.addEventListener(PLAY_EVENT, onRequest);
    return () => window.removeEventListener(PLAY_EVENT, onRequest);
  }, [video.id]);

  // Only one video plays at a time
  const pauseOthers = () => {
    document.querySelectorAll("video").forEach((element) => {
      if (element !== player.current && !element.paused) element.pause();
    });
  };

  return (
    <div
      ref={wrapper}
      className={`relative ${vertical ? "aspect-[9/16] rounded-xl" : "aspect-video rounded-2xl"} w-full overflow-hidden bg-ink shadow-sm ring-1 ring-slate-900/10`}
    >
      {started ? (
        <video
          ref={player}
          src={video.src}
          poster={poster}
          controls
          autoPlay
          playsInline
          preload="metadata"
          onPlay={pauseOthers}
          aria-label={`${video.title} (video, ${video.duration})`}
          className="absolute inset-0 h-full w-full bg-ink"
        />
      ) : (
        <button
          type="button"
          onClick={() => setStarted(true)}
          aria-label={`Play video: ${video.title} (${video.duration})`}
          className="group absolute inset-0 h-full w-full cursor-pointer"
        >
          <Image src={poster} alt="" fill sizes={sizes} className="object-cover" />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" aria-hidden="true" />
          <span
            className={`absolute flex items-center gap-2.5 rounded-full bg-surface text-ink font-semibold shadow-lg ring-1 ring-black/5 transition-transform group-hover:scale-[1.03] ${
              large ? "bottom-3 left-3 pl-1.5 pr-3.5 py-1.5 text-sm sm:bottom-5 sm:left-5 sm:pl-2 sm:pr-5 sm:py-2 sm:text-base" : "bottom-3 left-3 pl-1.5 pr-3.5 py-1.5 text-sm"
            }`}
            aria-hidden="true"
          >
            <span className={`flex items-center justify-center rounded-full bg-ink text-white ${large ? "w-7 h-7 sm:w-10 sm:h-10" : "w-7 h-7"}`}>
              <svg className={large ? "w-3 h-3 sm:w-4 sm:h-4 ml-0.5" : "w-3 h-3 ml-0.5"} viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5.14v13.72a1 1 0 001.5.86l11-6.86a1 1 0 000-1.72l-11-6.86A1 1 0 008 5.14z" />
              </svg>
            </span>
            Play
            {/* Short versions show their length next to the player, so the pill fits the narrow poster */}
            {!vertical && <span className="font-medium tabular-nums text-slate-500">{video.duration}</span>}
          </span>
        </button>
      )}
    </div>
  );
}
