"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * StackedPillars — Leadership, Education, Health as three full-height cards
 * that stack as you scroll. Each card pins; the next slides up over it, and
 * the one underneath recedes (scales down, dims), so the three pillars
 * build into a physical deck rather than scrolling past as sections.
 *
 * Each card's photograph also drifts inside its frame (a slow parallax
 * zoom), which keeps a pinned card alive while it waits.
 */
const tones = {
  ink: "bg-ink text-paper",
  sand: "bg-[#efe7da] text-ink",
  iris: "bg-iris text-paper",
};

export function StackedPillars({ pillars }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <div ref={ref} className="relative bg-paper px-3 md:px-5">
      {pillars.map((p, i) => {
        const targetScale = 1 - (pillars.length - 1 - i) * 0.05;
        return (
          <PillarCard
            key={p.href}
            pillar={p}
            index={i}
            total={pillars.length}
            progress={scrollYProgress}
            range={[i / pillars.length, 1]}
            targetScale={targetScale}
          />
        );
      })}
    </div>
  );
}

function PillarCard({ pillar, index, total, progress, range, targetScale }) {
  const ref = useRef(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress: local } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const imgScale = useTransform(local, [0, 1], [1.35, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);
  const dim = useTransform(progress, range, [0, index === total - 1 ? 0 : 0.45]);

  return (
    <div ref={ref} className="sticky top-0 flex h-svh items-center justify-center">
      <motion.article
        style={{ scale: reduce ? 1 : scale, top: `calc(3svh + ${index * 22}px)` }}
        className={cn(
          "relative flex h-[82svh] w-full max-w-[1400px] origin-top flex-col overflow-hidden rounded-[28px] md:rounded-[40px] lg:flex-row",
          tones[pillar.tone],
        )}
      >
        <div className="relative flex flex-1 flex-col justify-between p-7 md:p-12 lg:p-16">
          <div className="flex items-center justify-between">
            <span className="text-eyebrow font-semibold tracking-[0.16em] uppercase opacity-70">
              {pillar.eyebrow}
            </span>
            <span className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-none italic opacity-30">
              0{index + 1}
            </span>
          </div>

          <div>
            <h3 className="font-display text-[clamp(2.75rem,6.2vw,6.5rem)] leading-[0.92] tracking-[-0.018em] text-balance">
              {pillar.title}
            </h3>
            {pillar.subtitle && (
              <p className="mt-3 font-display text-[clamp(1.5rem,2.4vw,2.25rem)] italic opacity-60">
                {pillar.subtitle}
              </p>
            )}
            <p className="mt-6 max-w-[38ch] text-lead opacity-80">{pillar.body}</p>
            <Link
              href={pillar.href}
              className={cn(
                "group mt-8 inline-flex items-center gap-3 rounded-full py-3 pr-3 pl-6 text-[16px] font-medium transition-colors duration-300",
                pillar.tone === "sand" ? "bg-ink text-paper hover:bg-ink/85" : "bg-paper text-ink hover:bg-paper/85",
              )}
            >
              {pillar.cta}
              <span
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-500 ease-focus group-hover:rotate-45",
                  pillar.tone === "sand" ? "bg-paper text-ink" : "bg-ink text-paper",
                )}
              >
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>

        <div className="relative m-3 min-h-[34svh] flex-1 overflow-hidden rounded-[20px] md:m-4 md:rounded-[30px] lg:ml-0" data-cursor="View">
          <motion.div className="absolute inset-0" style={{ scale: reduce ? 1 : imgScale }}>
            <Image
              src={pillar.media.src}
              alt={pillar.media.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              style={pillar.media.focalPoint ? { objectPosition: pillar.media.focalPoint } : undefined}
            />
          </motion.div>
        </div>

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-ink"
          style={{ opacity: reduce ? 0 : dim }}
        />
      </motion.article>
    </div>
  );
}
