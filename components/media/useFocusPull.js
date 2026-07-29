"use client";

import { useEffect, useRef, useState } from "react";

/**
 * useFocusPull — the brand idea as an interaction: scrolling becomes
 * focusing. Spec: CREATIVE_DIRECTION.md Moment 2, DESIGN_SYSTEM.md §12.6.
 *
 * Shared by `Figure` and `FullBleedFigure`, which is the only reason this is
 * a hook rather than logic inlined in one component — it has exactly two
 * consumers, not a hypothetical future one.
 *
 * SAFE-BY-DEFAULT, on purpose. The returned `blurred` flag starts `false`
 * (sharp) and can only ever become `true` inside an effect, never on the
 * first render. Three things that guarantees:
 *
 *   1. Server and client markup match on hydration — no blurred-then-fixed
 *      flash from an SSR mismatch.
 *   2. An image already inside the viewport's centre band at mount (a short
 *      page, a fast scroll-restore) is measured once and never blurred at
 *      all — only images that have *not yet* reached centre get the pull,
 *      which is the only case the effect is designed for.
 *   3. `prefers-reduced-motion` and `enabled={false}` both take the same
 *      early exit: the image simply never blurs.
 *
 * The centre band is expressed as `rootMargin: "-40% 0px -40% 0px"`, which
 * shrinks the observer's root to the middle 20% of the viewport — a common
 * technique for "resolves as it reaches centre" reveals, and it fires once
 * then disconnects (DESIGN_SYSTEM.md §12.6: "only one image animates at a
 * time" — see the note in Figure.js for why no cross-component mutex is
 * needed to enforce that on a single-column page).
 */
export function useFocusPull({ enabled = true } = {}) {
  const ref = useRef(null);
  const [blurred, setBlurred] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!enabled || !node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Reduced motion renders every photograph sharp — not a degraded
      // version of the reveal, the same composition without it (§12.7).
      return;
    }

    const rect = node.getBoundingClientRect();
    const centreTop = window.innerHeight * 0.4;
    const centreBottom = window.innerHeight * 0.6;
    const alreadyCentred = rect.top < centreBottom && rect.bottom > centreTop;

    if (alreadyCentred) {
      // Nothing to animate to — it's already where the reveal would end.
      return;
    }

    setBlurred(true);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBlurred(false);
          observer.disconnect();
        }
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [enabled]);

  return { ref, blurred };
}
