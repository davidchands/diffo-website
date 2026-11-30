"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

/**
 * VideoMorph — a film that starts as a small horizontal pill (the shape of
 * the site's buttons) and, as you scroll, morphs into a tall rounded screen
 * — the vertical frame the footage was actually shot in, so it is shown
 * sharp and uncropped rather than blown up to fill a landscape window.
 * The two halves of the headline part to either side as the film opens
 * between them.
 *
 * Muted, looping, playsInline, and loaded only when near the viewport
 * (`preload="none"` until then), so the file costs nothing to a visitor
 * who never scrolls this far. Paused when off-screen. Under reduced
 * motion: no autoplay — the poster shows with native controls.
 */
export function VideoMorph({ video, left, right, caption }) {
  const ref = useRef(null);
  const vid = useRef(null);
  const reduce = useReducedMotionSafe();
  const near = useInView(ref, { margin: "50% 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const width = useTransform(scrollYProgress, [0, 0.6], ["min(34vw, 420px)", "min(46svh, 62vw)"]);
  const height = useTransform(scrollYProgress, [0, 0.6], ["min(13vw, 160px)", "min(82svh, 110vw)"]);
  const radius = useTransform(scrollYProgress, [0, 0.6], [999, 36]);
  const innerScale = useTransform(scrollYProgress, [0, 0.6], [1.6, 1]);
  const leftX = useTransform(scrollYProgress, [0, 0.6], ["0vw", "-5vw"]);
  const rightX = useTransform(scrollYProgress, [0, 0.6], ["0vw", "5vw"]);
  const wordOpacity = useTransform(scrollYProgress, [0.55, 0.8], [1, 0.9]);
  const capOpacity = useTransform(scrollYProgress, [0.55, 0.75], [0, 1]);

  useEffect(() => {
    const v = vid.current;
    if (!v || reduce) return;
    if (near) {
      if (v.preload === "none") {
        v.preload = "auto";
        v.load();
      }
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [near, reduce]);

  if (reduce) {
    return (
      <section className="bg-ink px-5 py-24 text-paper md:px-10">
        <h2 className="text-center font-display text-display-l">
          {left} <em>{right}</em>
        </h2>
        <video
          className="mx-auto mt-10 aspect-[9/16] max-h-[80svh] rounded-[28px] object-cover"
          src={video.src}
          poster={video.poster}
          controls
          muted
          playsInline
          preload="none"
          aria-label={video.alt}
        />
      </section>
    );
  }

  return (
    <section ref={ref} className="diffo-grain relative h-[240svh] bg-ink text-paper">
      <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden">
        <h2 className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-between py-[7svh] md:flex-row md:justify-center md:gap-[max(min(36vw,440px),calc(46svh+2rem))] md:py-0 font-display text-[clamp(2.5rem,6.5vw,7.5rem)] leading-none tracking-[-0.015em] whitespace-nowrap mix-blend-difference">
          <motion.span style={{ x: leftX, opacity: wordOpacity }}>{left}</motion.span>
          <motion.span style={{ x: rightX, opacity: wordOpacity }} className="italic">
            {right}
          </motion.span>
        </h2>

        <motion.div
          className="relative overflow-hidden bg-paper/5"
          style={{ width, height, borderRadius: radius }}
        >
          <motion.video
            ref={vid}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ scale: innerScale }}
            src={video.src}
            poster={video.poster}
            muted
            loop
            playsInline
            preload="none"
            aria-label={video.alt}
          />
        </motion.div>

        <motion.p
          style={{ opacity: capOpacity }}
          className="absolute inset-x-0 bottom-6 px-5 text-center text-caption tracking-[0.04em] text-paper/75 md:bottom-8"
        >
          {caption}
        </motion.p>
      </div>
    </section>
  );
}
