"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * RevealMedia — a photograph that opens like an aperture as it enters the
 * viewport: a circle (the eye again) widening into a rounded frame, while
 * the image inside settles from a slight zoom. Scroll-linked, so it opens
 * at the reader's pace and closes again if they scroll back.
 */
export function RevealMedia({ media, className, sizes = "(min-width: 1024px) 55vw, 100vw", ratio = "4 / 5" }) {
  const ref = useRef(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.25"] });
  const clip = useTransform(
    scrollYProgress,
    [0, 1],
    ["circle(18% at 50% 50%)", "circle(75% at 50% 50%)"],
  );
  const scale = useTransform(scrollYProgress, [0, 1], [1.3, 1]);

  return (
    <div
      ref={ref}
      data-cursor="View"
      className={cn("relative overflow-hidden rounded-[28px] md:rounded-[36px]", className)}
      style={{ aspectRatio: ratio }}
    >
      <motion.div className="absolute inset-0" style={{ clipPath: reduce ? "none" : clip }}>
        <motion.div className="absolute inset-0" style={{ scale: reduce ? 1 : scale }}>
          <Image src={media.src} alt={media.alt} fill sizes={sizes} className="object-cover" />
        </motion.div>
      </motion.div>
    </div>
  );
}
