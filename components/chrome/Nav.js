"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { cn } from "@/lib/cn";
import { navAction, navLabels, navLinks, site } from "@/content/site";
import { Button } from "@/components/primitives/Button";
import { IconButton } from "@/components/primitives/IconButton";
import { MobileMenu } from "./MobileMenu";
import { Wordmark } from "@/components/motion/EyeMark";
import { Magnetic } from "@/components/motion/Magnetic";

/**
 * Nav — the primary navigation bar.
 * Spec: COMPONENTS.md §3, SITEMAP.md §2, DESIGN_SYSTEM.md §8.
 *
 * Six destinations, one action, no dropdowns, no search, no second button.
 * The three pillars sit directly in the bar rather than behind a
 * "Programmes" menu — the clearest signal that DIFFO leads with its work,
 * not its org chart.
 *
 * This is one of only seven client components on the site. It needs scroll
 * state; almost everything else is a Server Component, and the performance
 * budget depends on keeping it that way (ARCHITECTURE.md §4).
 */

/** Scroll past this (px) before the bar takes its solid background. */
const SOLID_AFTER = 24;

export function Nav({ variant, tone }) {
  const pathname = usePathname();

  /**
   * Nav is mounted once, globally, in the root layout — every route gets it
   * automatically, which is the whole point of global chrome. But the
   * homepage needs different behaviour: hidden until the iris hero has been
   * scrolled past, and transparent-over-photograph rather than solid, per
   * HOMEPAGE.md §2. Rather than push that decision out to every page (which
   * risks a page simply forgetting to set it, and re-introduces exactly the
   * per-page configuration global chrome is meant to avoid), Nav resolves
   * its own sensible default from the current route, and only falls back to
   * it when the caller hasn't passed an explicit prop. A page can still
   * override either value explicitly if a future route needs to.
   */
  const isHomepage = pathname === "/";
  // REDESIGN: the homepage hero now carries its own calls to action and the
  // bar floats as a glass pill, so it is present from the first frame on
  // every route rather than hidden until the hero has been scrolled past.
  const resolvedVariant = variant ?? "persistent";
  const resolvedTone = tone ?? (isHomepage ? "over-media" : "solid");

  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState({ past: false, beyondHero: false });
  const triggerRef = useRef(null);
  const solidSentinelRef = useRef(null);
  const heroSentinelRef = useRef(null);

  /**
   * Scroll state is derived from two zero-width sentinels sitting at the top
   * of the document, watched with IntersectionObserver — not from a scroll
   * listener.
   *
   * IntersectionObserver reacts to *position*, however that position came
   * about. A scroll listener only reacts to scroll *events*, and there are
   * several ways the page can move without firing one: the browser restoring
   * position on back-navigation, an anchor jump, or a programmatic scroll.
   * In each of those cases an event-driven bar desyncs — visibly wrong until
   * the visitor happens to scroll again.
   *
   * It is also cheaper. The observer fires only when a boundary is crossed,
   * off the main thread, with no per-frame work and no rAF throttling to get
   * right. On the mid-range Android this site is built for, scroll cost is
   * the easiest thing to get wrong.
   *
   * The hero sentinel is sized in `dvh`, so it tracks viewport height through
   * rotation and mobile browser-chrome changes without any resize handling.
   */
  useEffect(() => {
    const targets = [
      [solidSentinelRef.current, "past"],
      [heroSentinelRef.current, "beyondHero"],
    ].filter(([node]) => node);

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setScroll((prev) => {
          const next = { ...prev };

          for (const entry of entries) {
            const key = entry.target.dataset.sentinel;
            // Scrolled past the sentinel entirely — it has left the top of
            // the viewport. `boundingClientRect.bottom` guards against the
            // sentinel being off-screen for any other reason.
            next[key] =
              !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
          }

          // Bail out of the render if nothing meaningful changed.
          return prev.past === next.past && prev.beyondHero === next.beyondHero
            ? prev
            : next;
        });
      },
      { threshold: 0 },
    );

    // Observing fires an initial callback, so state is correct on first
    // paint and after a back-navigation without any extra work.
    for (const [node] of targets) observer.observe(node);
    return () => observer.disconnect();
  }, []);

  /**
   * `hidden-until-scroll` is the homepage. `persistent` is everywhere else —
   * a visitor who has decided is never more than one click from acting.
   */
  const visible = resolvedVariant === "persistent" || scroll.beyondHero;

  /**
   * `over-media` pages open on a full-bleed photograph, so the bar starts
   * transparent with Paper text and takes its solid background once scrolled
   * clear. The homepage never uses this: it appears already solid, below
   * the hero.
   */
  const solid = resolvedTone === "solid" || scroll.past;

  const closeMenu = useCallback(() => {
    setOpen(false);
    // Return focus to the control that opened the sheet. Without this,
    // focus falls back to the document and a keyboard user loses their
    // place entirely.
    triggerRef.current?.focus();
  }, []);

  return (
    <>
      {/* Scroll sentinels. Zero-width, non-interactive, and hidden from
          assistive technology — they exist only to be watched. Absolutely
          positioned so they sit in the document flow at the very top and
          scroll away with it, rather than inside the fixed header. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-0 w-0"
      >
        {/* Both are anchored to top:0 independently rather than stacked in
            flow, so each measures from the top of the document and the hero
            threshold is exactly one viewport — not one viewport plus 24px.

            They are 1px wide, not zero. IntersectionObserver never reports a
            zero-area target — not even the initial callback — so a `w-0`
            sentinel silently observes nothing. */}
        <div
          ref={solidSentinelRef}
          data-sentinel="past"
          className="absolute top-0 left-0 w-px"
          style={{ height: SOLID_AFTER }}
        />
        <div
          ref={heroSentinelRef}
          data-sentinel="beyondHero"
          // Sized in dvh so it follows viewport height through rotation and
          // mobile browser-chrome collapse with no resize listener.
          className="absolute top-0 left-0 h-dvh w-px"
        />
      </div>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4",
          "transition-opacity duration-[400ms] ease-focus",
          visible ? "opacity-100" : "opacity-0",
        )}
        // `inert` removes a hidden bar from the tab order AND the
        // accessibility tree. React 19 supports it natively.
        inert={!visible}
      >
        {/* REDESIGN: a floating glass pill rather than a full-width bar.
            Transparent with Paper text over the homepage photograph; once
            scrolled it frosts — translucent Paper with a backdrop blur and
            a hairline — so the page keeps moving visibly behind it. */}
        <nav
          aria-label={navLabels.primary}
          className={cn(
            "mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-6 rounded-full pr-2 pl-5 md:h-16 md:pl-7",
            "transition-[background-color,border-color,box-shadow,color,backdrop-filter] duration-[500ms] ease-focus",
            solid
              ? "border border-ink/8 bg-paper/85 text-ink shadow-[0_8px_32px_-12px_rgba(10,10,11,0.18)] backdrop-blur-xl backdrop-saturate-150"
              : "border border-paper/0 bg-transparent text-paper",
          )}
        >
          <Link
            href="/"
            aria-label={navLabels.home}
            className="text-[30px] tracking-[-0.012em] transition-opacity duration-[150ms] ease-focus hover:opacity-80 md:text-[32px]"
          >
            <Wordmark tone={solid ? "ink" : "paper"} />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              // Nested routes mark their parent active.
              const current =
                pathname === link.href || pathname.startsWith(`${link.href}/`);

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "group relative block rounded-full px-4 py-2 text-[15px] font-medium transition-[opacity,background-color] duration-[200ms] ease-focus",
                      current
                        ? solid
                          ? "bg-ink/6 opacity-100"
                          : "bg-paper/14 opacity-100"
                        : solid
                          ? "opacity-72 hover:bg-ink/5 hover:opacity-100"
                          : "opacity-80 hover:bg-paper/10 hover:opacity-100",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1">
            <Magnetic strength={0.25}>
              <Button href={navAction.href} variant="primary" size="md">
                {navAction.label}
              </Button>
            </Magnetic>

            <IconButton
              ref={triggerRef}
              as={Menu}
              label={navLabels.openMenu}
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="lg:hidden"
            />
          </div>
        </nav>
      </header>

      <MobileMenu id="mobile-menu" open={open} onClose={closeMenu} />
    </>
  );
}
