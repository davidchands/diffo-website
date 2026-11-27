"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useEffect, useId, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/cn";

// Sunburst: 40 tapered rays between r=21 and r=31.5. Computed once, and
// rounded, so server and client serialise the path identically (raw
// floating-point output differs between runtimes and breaks hydration).
const RAYS = Array.from({ length: 40 }, (_, i) => {
  const a = (i / 40) * Math.PI * 2;
  const w = 0.055;
  const p = (r, o) =>
    `${(50 + Math.cos(a + o) * r).toFixed(2)},${(50 + Math.sin(a + o) * r).toFixed(2)}`;
  return `M${p(21, -w)} L${p(31.5, 0)} L${p(21, w)} Z`;
}).join(" ");

/**
 * EyeMark — the eye from the DIFFO logo, drawn as live SVG.
 *
 * The logo's final "O" is an eye: an Iris-blue ring around a sunburst iris
 * and a pupil with a single highlight. Here it is alive: the pupil follows
 * the pointer (spring-smoothed, so it drifts rather than snaps) and the eye
 * blinks every few seconds. It is the site's signature gesture — the page
 * opens with an eye opening (the iris reveal) and closes with this eye
 * looking back at the reader from the footer.
 *
 * Decorative: always aria-hidden. Under reduced motion it is perfectly
 * still — no tracking, no blink.
 *
 * @param {'ink'|'paper'} tone - colour of the iris/pupil. Ink on light
 *   backgrounds (as in the logo), Paper on dark ones.
 * @param {boolean} track - follow the pointer.
 * @param {boolean} blink - blink periodically.
 */
export function EyeMark({ tone = "ink", track = true, blink = true, className }) {
  const ref = useRef(null);
  const lidRef = useRef(null);
  const reduce = useReducedMotionSafe();
  const uid = useId().replace(/:/g, "");

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 140, damping: 18, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 140, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (!track || reduce) return;
    const onMove = (e) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      // Pupil travel is capped at 9 viewBox units; it eases toward the
      // cap with distance so nearby movement still reads.
      const reach = Math.min(9, dist / 40);
      x.set((dx / dist) * reach);
      y.set((dy / dist) * reach);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [track, reduce, x, y]);

  useEffect(() => {
    if (!blink || reduce) return;
    let t;
    const schedule = () => {
      t = setTimeout(() => {
        const lid = lidRef.current;
        if (lid) {
          lid.animate(
            [
              { transform: "scaleY(1)" },
              { transform: "scaleY(0.08)", offset: 0.45 },
              { transform: "scaleY(1)" },
            ],
            { duration: 260, easing: "cubic-bezier(0.4,0,0.2,1)" },
          );
        }
        schedule();
      }, 3200 + Math.random() * 3800);
    };
    schedule();
    return () => clearTimeout(t);
  }, [blink, reduce]);

  const fg = tone === "paper" ? "var(--color-paper)" : "var(--color-ink)";
  const hl = tone === "paper" ? "var(--color-ink)" : "var(--color-paper)";

  return (
    <svg
      ref={ref}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      className={cn("inline-block", className)}
    >
      <defs>
        <clipPath id={`eye-${uid}`}>
          <circle cx="50" cy="50" r="40" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="44" fill="none" stroke="var(--color-iris)" strokeWidth="5.5" />
      <g clipPath={`url(#eye-${uid})`}>
        <g ref={lidRef} style={{ transformOrigin: "50px 50px", transformBox: "view-box" }}>
          <motion.g style={{ x: sx, y: sy }}>
            <path d={RAYS} fill={fg} />
            <circle cx="50" cy="50" r="19" fill={fg} />
            <circle cx="44" cy="43" r="5" fill={hl} />
          </motion.g>
        </g>
      </g>
    </svg>
  );
}

/**
 * Wordmark — "DIFF" set in Bodoni with the EyeMark as its final O, the way
 * the logo is drawn. Sized by font-size: the eye is 0.74em, sitting on the
 * baseline like a capital O.
 */
export function Wordmark({ tone = "ink", className, eyeClassName, track = true }) {
  return (
    <span className={cn("inline-flex items-baseline font-display leading-none", className)}>
      <span>DIFF</span>
      <EyeMark
        tone={tone}
        track={track}
        className={cn("ml-[0.04em] h-[0.74em] w-[0.74em] translate-y-[0.02em] self-baseline", eyeClassName)}
      />
    </span>
  );
}
