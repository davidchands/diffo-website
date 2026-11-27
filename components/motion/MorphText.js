"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useEffect, useId, useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * MorphText — words that melt into one another.
 *
 * Two stacked spans cross-fade while blurring, and an SVG alpha-threshold
 * filter on the container snaps the blurred overlap back into hard edges.
 * The result is letterforms that appear to liquefy and re-form as the next
 * word, rather than a plain fade: "Chances." becomes "Choices." becomes
 * "Changes." — the organisation's own tagline, told as one continuous shape.
 *
 * Accessibility: the visible spans are aria-hidden; the full sequence is
 * announced once through a visually hidden label, so a screen reader hears
 * the whole tagline instead of a word that keeps changing under it.
 * Reduced motion: the first word, still.
 */
export function MorphText({
  words,
  morphTime = 1.1,
  holdTime = 1.9,
  className,
  label,
}) {
  const a = useRef(null);
  const b = useRef(null);
  const reduce = useReducedMotionSafe();
  const fid = `morph-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    if (reduce || words.length < 2) return;
    const t1 = a.current;
    const t2 = b.current;
    if (!t1 || !t2) return;

    // Start one before the first word, so that the resting state shows
    // words[0] — the same word the server rendered.
    let index = words.length - 1;
    let morph = 0;
    let cooldown = holdTime;
    let last = performance.now();
    let raf;

    t1.textContent = words[index % words.length];
    t2.textContent = words[(index + 1) % words.length];

    const setMorph = (f) => {
      t2.style.filter = `blur(${Math.min(8 / f - 8, 100)}px)`;
      t2.style.opacity = `${Math.pow(f, 0.4) * 100}%`;
      const g = 1 - f;
      t1.style.filter = `blur(${Math.min(8 / g - 8, 100)}px)`;
      t1.style.opacity = `${Math.pow(g, 0.4) * 100}%`;
    };

    const rest = () => {
      morph = 0;
      t2.style.filter = "";
      t2.style.opacity = "100%";
      t1.style.filter = "";
      t1.style.opacity = "0%";
    };

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      const wasCooling = cooldown > 0;
      cooldown -= dt;

      if (cooldown <= 0) {
        if (wasCooling) {
          index++;
          t1.textContent = words[index % words.length];
          t2.textContent = words[(index + 1) % words.length];
        }
        morph -= cooldown;
        cooldown = 0;
        let f = morph / morphTime;
        if (f > 1) {
          cooldown = holdTime;
          f = 1;
        }
        setMorph(f);
      } else {
        rest();
      }
    };

    rest();
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce, words, morphTime, holdTime]);

  return (
    <span className={cn("relative block", className)}>
      <span className="sr-only">{label ?? words.join(" ")}</span>
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <defs>
          <filter id={fid}>
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 255 -140"
            />
          </filter>
        </defs>
      </svg>
      <span
        aria-hidden="true"
        className="relative block"
        style={{ filter: reduce ? "none" : `url(#${fid}) blur(0.4px)` }}
      >
        {/* The first span sits in flow so the block has height; the second
            overlays it exactly. */}
        <span ref={a} className="block whitespace-nowrap">
          {words[0]}
        </span>
        <span ref={b} className="absolute inset-0 block whitespace-nowrap" style={{ opacity: 0 }}>
          {words[1]}
        </span>
      </span>
    </span>
  );
}
