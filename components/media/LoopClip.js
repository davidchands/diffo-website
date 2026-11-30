"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/**
 * LoopClip — a short, silent clip that plays like a living photograph.
 *
 * For footage with no sound worth hearing (a pan along a table of books),
 * where a play button would be ceremony. Muted, looping, playsInline;
 * loads and plays only while on screen, pauses when scrolled away. Under
 * reduced motion it never plays — the poster stands in as a still.
 *
 * For real footage with its own sound and story, use VideoFrame instead.
 */
export function LoopClip({ src, poster, alt, width, height, className }) {
  const ref = useRef(null);
  const reduce = useReducedMotionSafe();

  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (v.preload === "none") {
            v.preload = "auto";
            v.load();
          }
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: "25% 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={alt}
      className={cn("block h-full w-full object-cover", className)}
      style={{ aspectRatio: `${width} / ${height}` }}
    />
  );
}
