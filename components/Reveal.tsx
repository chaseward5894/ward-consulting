"use client";

import { useEffect, useRef, useState } from "react";

// Fades content up as it scrolls into view. Renders visible on the server and
// without JS, so nothing is ever hidden from crawlers or screen readers.
// Anything that has reached or passed the viewport is revealed, so jumping
// straight to a section (e.g. via the nav) never leaves blank blocks above it.
export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reached = () => el.getBoundingClientRect().top < window.innerHeight * 0.92;
    if (reached()) return;

    setHidden(true);
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (reached()) {
          setHidden(false);
          cleanup();
        }
      });
    };
    const cleanup = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return cleanup;
  }, []);

  return (
    <div
      ref={ref}
      data-hidden={hidden}
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
