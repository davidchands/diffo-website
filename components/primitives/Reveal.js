"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/**
 * Reveal — the scroll-triggered half of the standard entrance.
 * Spec: DESIGN_SYSTEM.md §12.3.
 *
 * FIX: `.diffo-rise` (globals.css) is a pure CSS `animation` with no
 * scroll-awareness — it fires on mount. That is correct for the Hero, which
 * is above the fold and has nothing to wait for. It is wrong everywhere
 * else: React mounts the whole tree on load, so every below-the-fold
 * `diffo-rise` element (ActOpener, EmptyState, ChoicePanel) was finishing
 * its fade-and-rise off-screen within 500ms of page load — invisible to a
 * visitor who scrolls there thirty seconds later. The spec says "triggered
 * when the element is 15% into the viewport"; the CSS alone cannot do that,
 * only JS can. This component is the missing scroll-awareness.
 *
 * Fires once, then disconnects — entrances never replay on scroll-up
 * (DESIGN_SYSTEM.md §12.3), mirroring the same one-shot pattern already
 * used by `useFocusPull`.
 *
 * Reduced motion is resolved in the `useState` initializer, not inside the
 * effect: computing it there and calling `setState` synchronously in the
 * effect body is a real anti-pattern (an unconditional setState in an effect
 * causes an extra, avoidable render, and the `react-hooks` lint rule
 * correctly rejects it) — this codebase's own lint caught it. Reading it as
 * the initial state instead means a reduced-motion visitor never renders
 * the hidden frame at all, which is also strictly better than rendering
 * hidden and immediately re-rendering visible.
 *
 * SAFE BY CONSTRUCTION for the two audiences `diffo-rise` alone was
 * silently failing:
 *   · Reduced motion: renders the end-state immediately, matching every
 *     other motion primitive on the site (§12.7) — not a degraded version,
 *     the same composition without the transition.
 *   · No JS / a crawler that doesn't execute it: this is a Client
 *     Component, so its *server-rendered* HTML reflects this same initial
 *     state — `visible: false` on a normal render, meaning the raw markup
 *     genuinely does ship with `opacity:0` inline. A browser or crawler
 *     that never runs the effect never sees it revealed. That is what the
 *     `<noscript>` rule in app/layout.js exists to correct — this component
 *     does not solve that case by itself, and the comment that used to
 *     claim it did was wrong.
 */
export function Reveal({
  as: Component = "div",
  delay = 0,
  once = true,
  className,
  style,
  children,
  ...props
}) {
  const ref = useRef(null);

  // Lazy initializer: runs once, synchronously, during the first render —
  // before any effect — so a reduced-motion visitor's very first paint is
  // already the end-state. `typeof window` guards the server render, where
  // `window`/`matchMedia` do not exist; the server (and a no-JS client)
  // therefore starts hidden, which is exactly the case the <noscript> rule
  // in app/layout.js corrects.
  // REDESIGN FIX: reduced motion was resolved in a lazy useState
  // initialiser, which differs between server (false) and the first client
  // render (true) and threw a hydration error for reduced-motion visitors.
  // Resolved through useSyncExternalStore instead, which hydrates with the
  // server value and corrects itself on the next render.
  const reduce = useReducedMotionSafe();
  const [seen, setVisible] = useState(false);
  const visible = seen || reduce;

  useEffect(() => {
    // Already resolved to visible above (reduced motion) — nothing left for
    // an observer to do.
    if (visible) return;

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      // setState here is a response to the observer's own callback — an
      // external system reporting a change — which is the case effects are
      // for, distinct from the unconditional call this replaced.
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      // 15% into the viewport, per DESIGN_SYSTEM.md §12.3.
      { threshold: 0.15 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once, visible]);

  return (
    <Component
      ref={ref}
      data-reveal
      className={cn(seen && !reduce && "diffo-rise", className)}
      style={{
        ...style,
        "--rise-delay": `${delay}ms`,
        // Pre-animation hidden state, matching diffo-rise's own keyframe
        // `from` values exactly — when the class is added, the animation
        // starts from the same visual position, so there is no jump.
        ...(visible ? null : { opacity: 0, transform: "translateY(20px)" }),
      }}
      {...props}
    >
      {children}
    </Component>
  );
}
