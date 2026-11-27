"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useEffect, useRef, useState } from "react";
import { getImageProps } from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";

import { Button } from "@/components/primitives/Button";
import { MorphText } from "@/components/motion/MorphText";
import { Magnetic } from "@/components/motion/Magnetic";

const ease = [0.16, 1, 0.3, 1];

/**
 * HomeHero — the first ten seconds.
 *
 * 1. The eye opens: an Ink veil with a circular hole widens to reveal the
 *    photograph (the existing iris reveal, kept — it is the logo, moving).
 * 2. The tagline morphs: "Chances." melts into "Choices." into "Changes."
 * 3. On scroll, the full-bleed photograph contracts into a rounded frame
 *    floating on Ink — the page physically "steps back" from the opening
 *    image into the story — while the type lifts away.
 *
 * Art direction via <picture> + getImageProps so only one photograph is
 * ever downloaded (see the LOADING PRIORITY note in blocks/Hero.js — eager
 * + high fetch priority, no deprecated `priority`, no `preload`).
 */
export function HomeHero({ media, words, eyebrow, lead, primary, secondary, scrollLabel }) {
  const ref = useRef(null);
  const reduce = useReducedMotionSafe();
  const [veil, setVeil] = useState(true);

  useEffect(() => {
    // The veil's own CSS animation finishes at 900ms; remove the node after
    // so it can never sit over the hero, even where @property is missing.
    const t = setTimeout(() => setVeil(false), 1100);
    return () => clearTimeout(t);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const clip = useTransform(
    scrollYProgress,
    [0, 0.6],
    ["inset(0% 0% 0% 0% round 0px)", "inset(10% 4% 10% 4% round 44px)"],
  );
  const imgScale = useTransform(scrollYProgress, [0, 0.6], [1.08, 1]);
  const textY = useTransform(scrollYProgress, [0, 0.5], ["0%", "-35%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);

  const common = { alt: media.alt, sizes: "100vw", loading: "eager", fetchPriority: "high" };
  const { props: { srcSet: desktopSrcSet } } = getImageProps({ ...common, ...media.desktop });
  const { props: { srcSet: mobileSrcSet, ...imgProps } } = getImageProps({ ...common, ...media.mobile });

  return (
    <section ref={ref} className="relative h-[165svh] bg-ink" aria-label="Introduction">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div className="absolute inset-0" style={{ clipPath: reduce ? "none" : clip }}>
          <motion.div
            className="absolute inset-0"
            style={{ scale: reduce ? 1 : imgScale }}
          >
            <motion.div
              className="absolute inset-0"
              initial={reduce ? false : { scale: 1.18 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2.6, ease }}
            >
              <picture>
                <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
                <source srcSet={mobileSrcSet} />
                {/* eslint-disable-next-line jsx-a11y/alt-text -- alt arrives via imgProps */}
                <img {...imgProps} className="absolute inset-0 h-full w-full object-cover" />
              </picture>
            </motion.div>
          </motion.div>
          {/* Scrim: a bottom-weighted gradient tuned so the lead line clears
              AA against the brightest part of the photograph, plus a light
              top band so the floating nav reads over sky. */}
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,11,0.88)_0%,rgba(10,10,11,0.55)_35%,rgba(10,10,11,0.1)_65%,rgba(10,10,11,0.35)_100%)]" />
        </motion.div>

        {veil && <div aria-hidden="true" className="diffo-iris-veil pointer-events-none absolute inset-0 z-30" />}

        <motion.div
          className="relative z-10 flex h-full flex-col justify-end px-5 pb-10 text-paper md:px-10 md:pb-14 xl:px-16"
          style={reduce ? { y: 0, opacity: 1 } : { y: textY, opacity: textOpacity }}
        >
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.7 }}
            className="mb-4 flex items-center gap-3 text-eyebrow font-semibold tracking-[0.16em] uppercase text-paper/80"
          >
            <span className="h-px w-10 bg-paper/60" />
            {eyebrow}
          </motion.p>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 60, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.3, ease, delay: 0.55 }}
            className="font-display text-[clamp(4.25rem,15vw,15rem)] leading-[0.86] tracking-[-0.045em]"
          >
            <MorphText words={words} label={words.join(" ")} />
          </motion.h1>

          <div className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 1 }}
              className="max-w-[40ch] text-lead text-paper/88"
            >
              {lead}
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 1.15 }}
              className="flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <Button href={primary.href} variant="primary" size="lg" className="group gap-3 pr-6">
                  {primary.label}
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 ease-focus group-hover:translate-x-1"
                  />
                </Button>
              </Magnetic>
              <Magnetic>
                <Button
                  href={secondary.href}
                  variant="ghost"
                  size="lg"
                  className="border border-paper/35 bg-paper/10 text-paper backdrop-blur-md hover:bg-paper/20 active:bg-paper/25"
                >
                  {secondary.label}
                </Button>
              </Magnetic>
            </motion.div>
          </div>
        </motion.div>

        {/* Rotating scroll badge, bottom-right on desktop. */}
        <motion.div
          aria-hidden="true"
          initial={reduce ? false : { opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease, delay: 1.4 }}
          className="pointer-events-none absolute top-28 right-10 z-10 hidden h-28 w-28 text-paper lg:block xl:right-16"
        >
          <svg viewBox="0 0 100 100" className="diffo-spin absolute inset-0 h-full w-full">
            <defs>
              <path id="hero-badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
            </defs>
            <text className="fill-current text-[9.6px] font-medium tracking-[0.32em] uppercase">
              <textPath href="#hero-badge-circle">{scrollLabel}</textPath>
            </text>
          </svg>
          <span className="absolute inset-0 m-auto flex h-10 w-10 items-center justify-center rounded-full bg-paper/15 backdrop-blur">
            <ArrowDown className="h-4 w-4" />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
