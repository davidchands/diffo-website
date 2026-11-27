"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useRef } from "react";
import { EyeMark } from "@/components/motion/EyeMark";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { cn } from "@/lib/cn";

const wrap = (min, max, v) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/**
 * VelocityMarquee — an endless line of words that drifts on its own and
 * surges with the scroll: scroll faster and it runs faster (and reverses
 * when you scroll back up), with a slight skew that reads as momentum.
 *
 * `separator` is "eye" (the logo eye, still) or "dot".
 *
 * The content is rendered four times so the loop never shows a seam; only
 * the first copy is exposed to assistive technology.
 */
export function VelocityMarquee({ items, baseVelocity = 2.5, className, itemClassName, separator }) {
  const reduce = useReducedMotionSafe();
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const skew = useTransform(smooth, [-2500, 0, 2500], [8, 0, -8]);
  const x = useTransform(base, (v) => `${wrap(-25, 0, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = dir.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * Math.abs(f);
    base.set(base.get() + move);
  });

  return (
    <div className={cn("overflow-hidden whitespace-nowrap", className)}>
      <motion.div className="flex w-max flex-nowrap" style={{ x, skewX: reduce ? 0 : skew }}>
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} className="flex" aria-hidden={copy > 0 ? "true" : undefined}>
            {items.map((item, i) => (
              <span key={`${copy}-${i}`} className={cn("flex shrink-0 items-center", itemClassName)}>
                <span>{item}</span>
                {separator === "eye" ? (
                  <EyeMark
                    track={false}
                    blink={false}
                    className="mx-[0.4em] h-[0.6em] w-[0.6em] shrink-0"
                  />
                ) : (
                  <span className="mx-[0.4em]">·</span>
                )}
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
