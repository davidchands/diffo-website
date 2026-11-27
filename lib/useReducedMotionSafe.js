"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (cb) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const get = () => window.matchMedia(QUERY).matches;

/**
 * Reduced-motion preference that is safe to branch markup on.
 *
 * framer-motion's `useReducedMotion` reads the media query during the very
 * first client render, so a component that renders different markup for
 * reduced motion disagrees with the server HTML and React throws a
 * hydration error. `useSyncExternalStore` renders the server value (false)
 * during hydration and then updates immediately after — no mismatch.
 */
export function useReducedMotionSafe() {
  return useSyncExternalStore(subscribe, get, () => false);
}
