"use client";

import { MotionConfig } from "framer-motion";

/**
 * Every framer-motion animation on the site honours the visitor's
 * reduced-motion setting by default: transforms are skipped and only
 * opacity changes remain. Components that need a fully still end state
 * (MorphText, the marquee, the eye) check `useReducedMotionSafe` (lib/) themselves.
 */
export function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
