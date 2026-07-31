"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/primitives/Icon";

/**
 * VideoFrame — a real gathering, in motion.
 * Spec: COMPONENTS.md §6, DESIGN_SYSTEM.md §4.2.
 *
 * Click-to-play, not autoplay. `preload="none"` on the underlying <video>
 * means the clip itself costs nothing over the wire until a visitor
 * actually taps play — which matters here specifically: the three source
 * clips were shot on a phone at 45 to 60 seconds each and came to this
 * project as HEVC files, a codec Chrome on Android (this site's primary
 * device) does not play natively at all. They were re-encoded to H.264 for
 * that reason, not just for size, and even compressed they run 5 to 12MB
 * each — real weight that a "muted background loop" would spend on every
 * visitor whether they wanted it or not. Gating it behind a tap spends
 * that weight only on someone who asked for it.
 *
 * Deliberately NOT muted once playing. DESIGN_SYSTEM.md §4.2's original
 * guidance ("muted, playsInline") was written with an autoplaying hero
 * background in mind, which browsers rightly restrict unless it's silent.
 * This is different: a visitor presses an explicit play button, which is
 * exactly the user gesture browser autoplay policy asks for, and a silent
 * clip of an assembly hall or a football match is a worse experience than
 * a real one with its own sound. Muted remains the right call for anything
 * that plays without being asked; this isn't that.
 *
 * At most one per page, never above the fold (DESIGN_SYSTEM.md §4.2) — it
 * is real content, not a decorative loop, and one considered placement per
 * page is what keeps it feeling that way.
 */
export function VideoFrame({
  src,
  poster,
  posterAlt,
  posterWidth,
  posterHeight,
  caption,
  className,
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className={cn("relative overflow-hidden rounded-md", className)}>
      <div
        className="relative"
        style={{ aspectRatio: `${posterWidth} / ${posterHeight}` }}
      >
        {playing ? (
          <video
            src={src}
            poster={poster}
            controls
            playsInline
            autoPlay
            preload="none"
            className="h-full w-full object-cover"
          >
            {/* No caption track exists for these clips yet — DIFFO has not
                supplied one, and writing dialogue that was never actually
                transcribed would be inventing content, the same category of
                mistake this project avoids everywhere else. A real <track>
                belongs here once a transcript exists. */}
          </video>
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full cursor-pointer"
            aria-label={`Play video: ${posterAlt}`}
          >
            <Image
              src={poster}
              alt={posterAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-ink/25 transition-colors duration-150 ease-focus group-hover:bg-ink/35"
            />
            <span
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper transition-transform duration-150 ease-focus group-hover:scale-105"
            >
              <Icon as={Play} size={24} className="ml-1 text-ink" />
            </span>
          </button>
        )}
      </div>

      {caption && !playing && (
        <figcaption className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ink/85 to-transparent p-5 text-caption text-paper">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
