"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

/**
 * IrisReveal — the ink veil that opens like an eye over the homepage hero.
 * Spec: CREATIVE_DIRECTION.md Moment 1, COMPONENTS.md §4.
 *
 * Internal to Hero. Not a public entry in the component inventory.
 *
 * This is the site's signature and it costs less than one second. It is also
 * the only client component in the Hero: the hero's photograph and type stay
 * server-rendered underneath, so the client boundary is this overlay and
 * nothing else (ARCHITECTURE.md §4).
 *
 * Four rules from the spec, all enforced here:
 *   · 900ms, once per session
 *   · skippable by any input
 *   · never replays on back-navigation
 *   · never blocks the LCP image
 *
 * The last one is why this renders an overlay rather than clipping the hero.
 * See the note on `.diffo-iris-veil` in globals.css.
 *
 * NOTE ON THE BLOCKED ASSET: COMPONENTS.md §15 lists this as blocked on the
 * vector logo. On building it, that turns out to be wrong — the reveal is a
 * plain expanding circle, which needs no artwork. The vector is still needed
 * for the wordmark and favicon, but not for this.
 */

/** Session key. Session, not local: a returning visitor tomorrow sees it again. */
const SEEN_KEY = "diffo:iris-seen";

/** Must exceed the 900ms animation. Safety net only — see below. */
const FALLBACK_MS = 1200;

/**
 * Module-scoped, computed once per page load and then frozen.
 *
 * Two reasons it is cached rather than read on demand. First,
 * useSyncExternalStore requires a snapshot that is stable across renders —
 * returning a freshly-read value each time would loop. Second, it survives
 * client-side navigation within the same document, so returning to the
 * homepage via the back button cannot replay the reveal even in the instant
 * before the sessionStorage write lands.
 */
let firstViewCache = null;

function getClientSnapshot() {
  if (firstViewCache === null) {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      // Private browsing or a partitioned storage context. Treat as unseen —
      // playing the reveal once too often is a far smaller failure than
      // throwing during render.
    }

    // Reduced motion renders the designed end-state, which for this moment is
    // simply the photograph, already revealed. Not a degraded version of the
    // animation — the same composition without the second (§12.7).
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    firstViewCache = !seen && !reduced;
  }
  return firstViewCache;
}

/** The server never renders the veil, so a repeat visitor gets no flash of
 *  black over the photograph during hydration, and a visitor without JS gets
 *  the photograph immediately. */
function getServerSnapshot() {
  return false;
}

/** The value is fixed for the life of the document, so there is nothing to
 *  subscribe to. React still requires a subscribe function with a cleanup. */
function subscribe() {
  return () => {};
}

export function IrisReveal() {
  const firstView = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const [done, setDone] = useState(false);
  const playing = firstView && !done;

  // Writing to sessionStorage is the one thing here that genuinely belongs in
  // an effect: synchronising an external system with React's state, with no
  // setState of its own.
  useEffect(() => {
    if (!firstView) return;
    try {
      window.sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Non-fatal; the reveal just isn't remembered.
    }
  }, [firstView]);

  useEffect(() => {
    if (!playing) return;

    const finish = () => setDone(true);

    // Skippable by any input. A visitor who has started reading, scrolling or
    // tabbing has told us they are past the moment, and holding a veil over
    // the content at that point is an imposition rather than a flourish.
    const events = ["pointerdown", "keydown", "wheel", "touchstart"];
    for (const type of events) {
      window.addEventListener(type, finish, { once: true, passive: true });
    }

    // Safety net. `--iris-r` only interpolates where @property is supported;
    // without it the animation still runs and still fires animationend, but
    // this guarantees the veil is removed even if that event never arrives.
    // A hard cut is an acceptable degradation. A permanently black screen
    // over the homepage is not.
    const timer = window.setTimeout(finish, FALLBACK_MS);

    return () => {
      for (const type of events) window.removeEventListener(type, finish);
      window.clearTimeout(timer);
    };
  }, [playing]);

  if (!playing) return null;

  return (
    <div
      // Purely presentational, and it covers the content it is revealing —
      // so it must be invisible to assistive technology, which has no use for
      // a transition it cannot see.
      aria-hidden="true"
      className="diffo-iris-veil pointer-events-none absolute inset-0 z-20"
      onAnimationEnd={() => setDone(true)}
    />
  );
}
