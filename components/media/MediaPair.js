import { cn } from "@/lib/cn";
import { Figure } from "./Figure";
import { Reveal } from "@/components/primitives/Reveal";

/**
 * MediaPair — a contained photograph beside a text block, reversible.
 * Spec: COMPONENTS.md §6, HOMEPAGE.md §7–9.
 *
 * Being reversible is the whole point: Education (§8) runs text-left,
 * photo-right; Health (§9) mirrors it, photo-left, text-right. That single
 * `mediaSide` flip is what makes two consecutive pillar sections read as two
 * different rooms rather than the same template with the colours swapped.
 *
 * Deliberately colour-agnostic. `MediaPair` only owns the grid split and the
 * photograph; the background and text colour belong to the `Section` the
 * caller wraps it in, and to the `tone` prop the caller passes down to
 * `BilingualPair` — keeping that decision in one place (the composing page)
 * rather than duplicated here.
 *
 * `bleed` (the single-side photograph overrun used once, on Section 5 — "the
 * page's one single-side bleed") is deliberately NOT a prop here. It is
 * composed directly in `page.js` for that one section instead of built into
 * this component, because a flourish used exactly once belongs at the call
 * site, not baked into a component every future pillar page will also reach
 * for.
 *
 * IMPLEMENTATION NOTE ON `mediaSpan`: column classes are looked up from a
 * fixed table rather than built with a template string
 * (`` `lg:col-span-${mediaSpan}` ``). Tailwind's compiler statically scans
 * source files for literal class names — a name assembled at runtime from a
 * prop is invisible to it, and the utility silently never ships. Every
 * combination this component supports is spelled out below in full so the
 * scanner can see it.
 */

/** column-span / column-start pairs for the media side, keyed by span. */
const mediaCols = {
  5: { span: "lg:col-span-5", startAfter: "lg:col-start-6" },
  6: { span: "lg:col-span-6", startAfter: "lg:col-start-7" },
  7: { span: "lg:col-span-7", startAfter: "lg:col-start-8" },
};

/** the text side always takes the remaining columns, starting at 1. */
const textCols = {
  5: "lg:col-span-5",
  6: "lg:col-span-6",
  7: "lg:col-span-7",
};

export function MediaPair({
  media,
  mediaSide = "right",
  mediaRatio = "4:5",
  mediaSpan = 6,
  focusPull = true,
  className,
  children,
}) {
  const textSpan = 12 - mediaSpan;
  const mediaFirst = mediaSide === "left";
  const cols = mediaCols[mediaSpan];

  if (process.env.NODE_ENV !== "production" && !cols) {
    console.warn(
      `[MediaPair] mediaSpan=${mediaSpan} has no entry in the column lookup — add one rather than interpolating a class name.`,
    );
  }

  return (
    <div
      className={cn(
        "grid items-center gap-12 lg:grid-cols-12 lg:gap-16",
        className,
      )}
    >
      {/* Mobile always stacks photograph-above-type regardless of which side
          the photo sits on at desktop (HOMEPAGE.md §5: reversed stacking on
          mobile confuses reading order). `order-1` on both wrappers pins
          that; the lg: order/column classes are what place things left or
          right once the grid is active. */}
      <div
        className={cn(
          "order-1",
          mediaFirst ? "lg:order-2" : "lg:order-1",
          textCols[textSpan],
          mediaFirst && cols?.startAfter,
        )}
      >
        {/* Previously had no entrance treatment at all — the photo
            focus-pulls, but the text simply snapped in, missing
            HOMEPAGE.md §7–9's "text block enters 120ms behind" the image. */}
        <Reveal delay={120}>{children}</Reveal>
      </div>

      <div
        className={cn("order-1", mediaFirst ? "lg:order-1" : "lg:order-2", cols?.span)}
      >
        <Figure
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          ratio={mediaRatio}
          focalPoint={media.focalPoint}
          focusPull={focusPull}
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </div>
    </div>
  );
}
