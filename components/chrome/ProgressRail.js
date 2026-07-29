"use client";

import { useEffect, useRef } from "react";

/**
 * ProgressRail — a 2px Iris hairline tracking scroll position, with three
 * tick marks at the act boundaries.
 * Spec: HOMEPAGE.md §2, COMPONENTS.md §3.
 *
 * "This is the page's only persistent piece of chrome besides the nav, and
 * it is information — so it remains active under reduced motion." That
 * requirement is what shapes the implementation below: the fill is driven
 * by *direct DOM style writes* on every scroll frame, not React state and
 * not a CSS transition. Two consequences follow, both intentional:
 *
 *   1. Nothing here re-renders on scroll — a React state update per scroll
 *      frame would be real, avoidable cost on the mid-range Android this
 *      whole site is budgeted for.
 *   2. There is no `transition` or `animation` property for the site-wide
 *      reduced-motion rule in globals.css to zero out. A progress scrubber
 *      that tracks scroll 1:1 has nothing to "reduce" — it isn't animating,
 *      it's reporting — so it satisfies "remains active under reduced
 *      motion" by construction rather than by a special-cased override.
 *
 * Renders two bars — a vertical one for the right edge (desktop) and a
 * horizontal one for the top edge (mobile), per HOMEPAGE.md §5 — and updates
 * both from the same scroll handler. Exactly one is visible at a time via
 * `hidden lg:block` / `lg:hidden`; the inactive one costs nothing since its
 * inline styles are cheap to set regardless of display state.
 *
 * `ActOpener` marks itself with `data-act-boundary` — three times, once per
 * act. This component discovers those markers generically on mount rather
 * than being handed refs or positions by the page composing it, which keeps
 * the two components decoupled: `page.js` does not need to know
 * `ProgressRail` exists to render its acts correctly, and `ProgressRail`
 * does not need to know how many acts there are ahead of time.
 */
export function ProgressRail() {
  const verticalRef = useRef(null);
  const horizontalRef = useRef(null);
  const tickPercentsRef = useRef([]);

  useEffect(() => {
    /** Boundary offsets change with viewport width (reflow, responsive
     *  column counts, font swap) — measured on mount and on resize, not
     *  just once. */
    const measureBoundaries = () => {
      const boundaries = Array.from(
        document.querySelectorAll("[data-act-boundary]"),
      );
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;

      tickPercentsRef.current = boundaries.map((el) => {
        const top = el.getBoundingClientRect().top + window.scrollY;
        return Math.min(100, Math.max(0, (top / scrollable) * 100));
      });

      for (const bar of [verticalRef.current, horizontalRef.current]) {
        if (!bar) continue;
        tickPercentsRef.current.forEach((pct, i) => {
          bar.style.setProperty(`--tick-${i}`, `${pct}%`);
        });
      }
    };

    /** rAF-throttled, passive scroll: at most one write per frame, and it
     *  can never block the scroll itself (DESIGN_SYSTEM.md §12.4 budget). */
    let frame = null;
    const writeProgress = () => {
      frame = null;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;

      if (verticalRef.current) verticalRef.current.style.setProperty("--progress", progress);
      if (horizontalRef.current) horizontalRef.current.style.setProperty("--progress", progress);
    };

    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(writeProgress);
    };

    let resizeTimer = null;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(measureBoundaries, 150);
    };

    measureBoundaries();
    writeProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.clearTimeout(resizeTimer);
    };
  }, []);

  // Two separate lists, not one shared array: a tick on the vertical bar
  // varies along `top` (with `left` pinned to the bar's centre); a tick on
  // the horizontal bar varies along `left` (with `top` pinned). Sharing one
  // element between both bars would need both axes to vary simultaneously,
  // which is wrong for either orientation.
  const verticalTicks = [0, 1, 2].map((i) => (
    <span
      key={i}
      aria-hidden="true"
      className="absolute left-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-paper"
      style={{ top: `var(--tick-${i}, -9999px)` }}
    />
  ));

  const horizontalTicks = [0, 1, 2].map((i) => (
    <span
      key={i}
      aria-hidden="true"
      className="absolute top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-paper"
      style={{ left: `var(--tick-${i}, -9999px)` }}
    />
  ));

  return (
    <div
      // Decorative wayfinding, not content — a screen reader has no use for
      // "you are 42% down the page" as a scroll position, and the act
      // headings it tracks are already in the document outline for anyone
      // navigating by heading.
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    >
      {/* Desktop: right edge, fills top-to-bottom. */}
      <div
        ref={verticalRef}
        className="absolute top-0 right-4 bottom-0 hidden w-0.5 bg-ink/12 lg:block"
      >
        <div
          className="absolute inset-x-0 top-0 h-full origin-top bg-iris"
          style={{ transform: "scaleY(var(--progress, 0))" }}
        />
        {verticalTicks}
      </div>

      {/* Mobile: top edge, fills left-to-right. */}
      <div
        ref={horizontalRef}
        className="absolute inset-x-0 top-0 h-0.5 bg-ink/12 lg:hidden"
      >
        <div
          className="absolute inset-y-0 left-0 h-full origin-left bg-iris"
          style={{ transform: "scaleX(var(--progress, 0))" }}
        />
        {horizontalTicks}
      </div>
    </div>
  );
}
