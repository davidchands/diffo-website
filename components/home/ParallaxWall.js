"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * ParallaxWall — every photograph, in four columns that travel at
 * different speeds as the wall scrolls past, so the grid shears and
 * re-forms like a living contact sheet. Hovering a frame lifts its colour
 * and zooms it gently. Two columns on phones, with lighter motion.
 */
export function ParallaxWall({ photos }) {
  const ref = useRef(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const speeds = [
    useTransform(scrollYProgress, [0, 1], ["4%", "-10%"]),
    useTransform(scrollYProgress, [0, 1], ["-3%", "5%"]),
    useTransform(scrollYProgress, [0, 1], ["8%", "-14%"]),
    useTransform(scrollYProgress, [0, 1], ["-2%", "3%"]),
  ];

  const cols = [[], [], [], []];
  photos.forEach((p, i) => cols[i % 4].push(p));

  return (
    <div ref={ref} className="relative overflow-hidden px-3 md:px-5">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {cols.map((col, c) => (
          <motion.div
            key={c}
            style={{ y: reduce ? 0 : speeds[c] }}
            className={c > 1 ? "hidden flex-col gap-3 md:flex md:gap-5" : "flex flex-col gap-3 md:gap-5"}
          >
            {col.map((p) => (
              <figure
                key={p.id}
                data-cursor="View"
                className="group relative overflow-hidden rounded-[18px] bg-ink/5 md:rounded-[24px]"
                style={{ aspectRatio: `${p.width} / ${p.height}` }}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover saturate-[0.85] transition-[transform,filter] duration-[900ms] ease-focus group-hover:scale-[1.06] group-hover:saturate-100"
                />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-ink/80 to-transparent p-4 pt-10 text-caption text-paper transition-transform duration-500 ease-focus group-hover:translate-y-0">
                  {p.caption}
                </figcaption>
              </figure>
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
