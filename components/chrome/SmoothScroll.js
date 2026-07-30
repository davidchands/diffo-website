"use client";

import { useState } from "react";
import { ReactLenis } from "lenis/react";

/**
 * SmoothScroll — the "weight, not lag" scrolling feel.
 * Spec: HOMEPAGE.md §2 ("lenis at lerp ≈ 0.09"), §6 ("Lenis: off, native
 * scroll" under reduced motion).
 *
 * `root` mode (not the default wrapper mode) is load-bearing here, not a
 * preference. Lenis's default integration wraps the page in a translated
 * `<div>` to fake smooth scroll — which turns every `position: fixed`
 * descendant (Nav, ProgressRail, MobileMenu, the focused SkipLink) into
 * something that behaves like `position: absolute` relative to that
 * transformed wrapper, breaking all of them. `root` mode renders no wrapper
 * at all and instead drives the real `window` scroll position directly
 * (confirmed by reading `lenis-react.mjs` and `lenis.d.ts` rather than
 * assuming): `window.scrollY` and native `scroll` events keep firing
 * exactly as before, which is what `Nav`'s sentinels, `ProgressRail`, and
 * `Reveal`/`useFocusPull`'s IntersectionObservers all depend on. None of
 * them needed to change for this to work.
 *
 * Reduced motion is resolved once, in a lazy `useState` initializer, not an
 * effect — the same pattern `Reveal` and `IrisReveal` already use for this
 * exact class of setting, and for the same reason: a `Context.Provider`
 * contributes no DOM of its own, so rendering `<ReactLenis root>` or not
 * produces byte-identical HTML either way — there is no hydration mismatch
 * to worry about, and no risk of the page's content remounting if this were
 * decided later and toggled.
 *
 * ARCHITECTURE.md §9's caution is still honoured: `data-scroll-behavior=
 * "smooth"` is not added to `<html>` in app/layout.js. That attribute would
 * restore Next 16's own scroll-behavior override during navigation, which
 * would fight Lenis for control of scroll position — Lenis owns it alone.
 */
export function SmoothScroll({ children }) {
  const [reducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  if (reducedMotion) return children;

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.09,
        // Lenis also intercepts touch by default in some configurations;
        // this site's target device is a touchscreen phone, and native
        // touch-scroll physics are what visitors already expect there —
        // smoothing is for wheel/trackpad input, not for masking touch.
        syncTouch: false,
      }}
    >
      {children}
    </ReactLenis>
  );
}
