"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

/**
 * RollingNumber — each digit spins up into place like an odometer when the
 * figure scrolls into view, staggered left to right.
 *
 * Only ever fed verified figures (a founding year, a delivered quantity, an
 * award year) — the animation dresses a fact up; it never stands in for one.
 * The real value is in the DOM as text for assistive technology.
 */
export function RollingNumber({ value, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotionSafe();
  // `once: true` keeps inView latched after the first intersection.
  const go = inView;

  const digits = String(value).split("");

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="inline-flex overflow-hidden leading-[1]">
        {digits.map((d, i) => {
          const n = Number(d);
          if (Number.isNaN(n)) return <span key={i}>{d}</span>;
          return (
            <span key={i} className="relative inline-block h-[1em] overflow-hidden">
              <motion.span
                className="flex flex-col"
                initial={false}
                animate={{ y: go || reduce ? `-${n}em` : "0em" }}
                transition={{ duration: 1.6 + i * 0.25, ease: [0.16, 1, 0.3, 1], delay: 0.1 + i * 0.08 }}
              >
                {Array.from({ length: 10 }, (_, k) => (
                  <span key={k} className="block h-[1em] leading-[1]">
                    {k}
                  </span>
                ))}
              </motion.span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
