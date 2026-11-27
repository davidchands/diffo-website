"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * ScrollWords — a statement that lights up one word at a time as it is
 * scrolled through, so the reader's own scroll is what "speaks" it.
 *
 * Words wrapped in *asterisks* in the source string are set in Bodoni
 * italic and Iris-tinted once lit — the emphasis is authored in content,
 * not hard-coded here. Real text throughout: selectable, translatable and
 * read normally by assistive technology. Reduced motion: fully lit.
 */
export function ScrollWords({ text, as: Tag = "p", className }) {
  const ref = useRef(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.4"],
  });
  const words = text.split(" ");

  return (
    <Tag ref={ref} className={cn("flex flex-wrap", className)}>
      {words.map((raw, i) => {
        const em = raw.startsWith("*");
        const word = raw.replace(/\*/g, "");
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <Word key={i} progress={scrollYProgress} range={[start, end]} em={em} still={reduce}>
            {word}
          </Word>
        );
      })}
    </Tag>
  );
}

function Word({ children, progress, range, em, still }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [8, 0]);
  return (
    <span className="relative mr-[0.25em] mt-[0.08em] inline-block">
      <motion.span
        style={still ? { opacity: 1, y: 0 } : { opacity, y }}
        className={cn("inline-block", em && "font-display italic text-[var(--accent,var(--color-iris))]")}
      >
        {children}
      </motion.span>
    </span>
  );
}
