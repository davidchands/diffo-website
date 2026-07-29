import { cn } from "@/lib/cn";
import { Container } from "./Container";

/**
 * Section — owns vertical rhythm and background for a page region.
 * Spec: DESIGN_SYSTEM.md §13, COMPONENTS.md §5.
 *
 * The reason this exists rather than every section hand-rolling its own
 * padding: pacing is supposed to be a *system* decision, not forty
 * individual ones (`COMPONENTS.md` §5). If every section chooses its own
 * `py-*` value, rhythm drifts the first time someone is in a hurry.
 *
 * `background="ink"` automatically adds ~20% to the vertical padding
 * (DESIGN_SYSTEM.md §13.2, rule 5) — a dark background compresses visually,
 * so matching a light section's padding *numerically* makes the dark one
 * feel tighter than it is. That correction lives here, once, rather than
 * being remembered per instance.
 */

/** Paper/standard padding, in Tailwind's spacing scale (n × 4px). Mobile →
 *  tablet → desktop, per DESIGN_SYSTEM.md §13.1. `act` is intentionally not
 *  expressed here: on this page the three act openers are viewport-height
 *  sections with their own bespoke spacing (see ActOpener), not padded
 *  content blocks — §13.1's generic `act` padding exists for the case where
 *  a future page needs an act-style opener without the vh-based treatment. */
const rhythm = {
  act: { base: "py-32 md:py-40 lg:py-50", ink: "py-38 md:py-48 lg:py-60" },
  standard: { base: "py-24 md:py-32 lg:py-40", ink: "py-29 md:py-38 lg:py-48" },
  compact: { base: "py-16 md:py-20 lg:py-24", ink: "py-19 md:py-24 lg:py-29" },
  flush: { base: "", ink: "" },
};

const backgrounds = {
  paper: "bg-paper text-ink",
  "paper-2": "bg-paper-2 text-ink",
  ink: "bg-ink text-paper",
  none: "",
};

export function Section({
  as: Component = "section",
  background = "paper",
  rhythm: rhythmKey = "standard",
  container = "default",
  divider,
  className,
  containerClassName,
  children,
  ...props
}) {
  const isInk = background === "ink";
  const padding = rhythm[rhythmKey][isInk ? "ink" : "base"];

  return (
    <Component
      className={cn(
        "relative",
        backgrounds[background],
        padding,
        divider === "top" && "border-t border-ink/12",
        divider === "bottom" && "border-b border-ink/12",
        // A hairline drawn directly on an Ink section would be invisible —
        // Ink-12 against Ink is Ink-12 against itself. Invert to Paper-12.
        divider && isInk && "border-paper/12",
        className,
      )}
      {...props}
    >
      {/* `container="bleed"` (100vw, no gutter) is used by full-bleed
          sections that manage their own inner layout — passing children
          straight through avoids wrapping them in a Container they don't
          need. Every other container size gets the standard wrapper. */}
      {container === "bleed" ? (
        children
      ) : (
        <Container size={container} className={containerClassName}>
          {children}
        </Container>
      )}
    </Component>
  );
}
