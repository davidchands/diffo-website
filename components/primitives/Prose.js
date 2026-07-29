import { cn } from "@/lib/cn";

/** DESIGN_SYSTEM.md §1.3: no paragraph over 45 words anywhere on the site. */
const MAX_WORDS = 45;

/**
 * Prose — body copy.
 * Spec: DESIGN_SYSTEM.md §1.2–§1.3, COMPONENTS.md §13.
 *
 * Two things this enforces that a bare `<p>` would not:
 *
 * 1. `container-text` measure (60–70 characters) via `max-w-[65ch]` — never
 *    the full column width, per the reading-measure rule in §1.3.
 * 2. A dev-only word-count warning. `CREATIVE_DIRECTION.md` §4.2 bans
 *    paragraphs over 45 words as a hard rule; a component that only *states*
 *    the rule in a comment is a rule nobody checks. This one flags a
 *    violation the moment it is rendered, in development only — it never
 *    runs in production and never blocks the render either way.
 */
export function Prose({ as: Component = "p", className, children, ...props }) {
  if (process.env.NODE_ENV !== "production" && typeof children === "string") {
    const words = children.trim().split(/\s+/).filter(Boolean).length;
    if (words > MAX_WORDS) {
      console.warn(
        `[Prose] ${words} words — over the site's 45-word paragraph limit (CREATIVE_DIRECTION.md §4.2). "${children.slice(0, 60)}…"`,
      );
    }
  }

  return (
    <Component className={cn("max-w-[65ch] text-body", className)} {...props}>
      {children}
    </Component>
  );
}
