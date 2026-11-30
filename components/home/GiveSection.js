"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { Magnetic } from "@/components/motion/Magnetic";

const ease = [0.16, 1, 0.3, 1];

/**
 * GiveSection — the ask, made beautiful.
 *
 * A dark stage lit by morphing light (CSS border-radius blobs in Iris and
 * dusk tones, blurred into a living gradient), one large promise, and the
 * three ways in as an expanding accordion: on desktop the hovered or
 * focused door widens to reveal its photograph and words while the others
 * narrow to slim, labelled strips. Every door is a real link, reachable and
 * fully readable by keyboard — focus opens a door exactly as hover does.
 * On phones the doors simply stack, all open.
 */
export function GiveSection({ eyebrow, headline, emphasis, body, primary, doors }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotionSafe();

  return (
    <section className="diffo-grain relative overflow-hidden bg-ink py-28 text-paper md:py-40" aria-labelledby="give-heading">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="diffo-blob top-[-10%] left-[-8%] h-[55vw] w-[55vw] bg-iris" />
        <div
          className="diffo-blob right-[-12%] bottom-[-20%] h-[50vw] w-[50vw] bg-[#ff7a3d]"
          style={{ animationDelay: "-6s", animationDuration: "22s", opacity: 0.55 }}
        />
        <div
          className="diffo-blob top-[30%] left-[35%] h-[32vw] w-[32vw] bg-[#7ea6ff]"
          style={{ animationDelay: "-11s", animationDuration: "26s", opacity: 0.6 }}
        />
        <div className="absolute inset-0 bg-ink/35" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.9, ease }}
          className="flex items-center gap-3 text-eyebrow font-semibold tracking-[0.16em] uppercase text-paper/75"
        >
          <span className="h-px w-10 bg-paper/50" />
          {eyebrow}
        </motion.p>

        <motion.h2
          id="give-heading"
          initial={reduce ? false : { opacity: 0, y: 50, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.2, ease }}
          className="mt-6 max-w-[14ch] font-display text-[clamp(3rem,8vw,8.5rem)] leading-[0.92] tracking-[-0.022em] text-balance"
        >
          {headline} <em className="text-[#a9c2ff]">{emphasis}</em>
        </motion.h2>

        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease, delay: 0.15 }}
            className="max-w-[42ch] text-lead text-paper/80"
          >
            {body}
          </motion.p>
          <Magnetic>
            <Link
              href={primary.href}
              className="group relative inline-flex h-16 items-center gap-4 overflow-hidden rounded-full bg-paper pr-3 pl-8 text-[18px] font-medium text-ink"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 rounded-full bg-iris transition-transform duration-500 ease-focus group-hover:scale-y-100" />
              <span className="relative transition-colors duration-500 group-hover:text-paper">{primary.label}</span>
              <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-500 ease-focus group-hover:rotate-45 group-hover:bg-paper group-hover:text-ink">
                <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
              </span>
            </Link>
          </Magnetic>
        </div>

        {/* Doors */}
        <ul className="mt-20 flex flex-col gap-4 md:mt-28 lg:h-[560px] lg:flex-row">
          {doors.map((d, i) => {
            const open = active === i;
            return (
              <li
                key={d.verb}
                onMouseEnter={() => setActive(i)}
                className={cn(
                  "group relative min-h-[440px] overflow-hidden rounded-[28px] transition-[flex-grow] duration-[900ms] ease-focus lg:min-h-0",
                  open ? "lg:flex-[3.2]" : "lg:flex-[1]",
                )}
                style={{ flexBasis: 0, flexGrow: undefined }}
              >
                <Link
                  href={d.href}
                  onFocus={() => setActive(i)}
                  className="absolute inset-0 flex flex-col justify-end p-7 md:p-10"
                  data-cursor={d.action}
                >
                  <Image
                    src={d.media.src}
                    alt={d.media.alt}
                    fill
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className={cn(
                      "object-cover transition-transform duration-[1200ms] ease-focus",
                      open ? "scale-100" : "lg:scale-110",
                    )}
                  />
                  <div
                    className={cn(
                      "absolute inset-0 transition-colors duration-700",
                      open
                        ? "bg-[linear-gradient(to_top,rgba(10,10,11,0.92),rgba(10,10,11,0.2)_70%)]"
                        : "bg-[linear-gradient(to_top,rgba(10,10,11,0.92),rgba(10,10,11,0.2)_70%)] lg:bg-ink/70",
                    )}
                  />
                  <span className="absolute top-7 left-7 font-display text-[3rem] leading-none italic text-paper/50 md:top-10 md:left-10">
                    0{i + 1}
                  </span>
                  <div className="relative">
                    <h3
                      className={cn(
                        "font-display text-[clamp(2rem,3.4vw,3.5rem)] leading-[0.95] tracking-[-0.012em] transition-opacity duration-500",
                        !open && "lg:max-w-[8ch]",
                      )}
                    >
                      {d.verb}
                    </h3>
                    <div
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-700 ease-focus",
                        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[1fr] opacity-100 lg:grid-rows-[0fr] lg:opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="mt-4 max-w-[40ch] text-body text-paper/85">{d.body}</p>
                        <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-paper/12 px-5 py-2.5 text-[15px] font-medium backdrop-blur-md">
                          {d.action}
                          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
