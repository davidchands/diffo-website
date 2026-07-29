"use client";

import Image from "next/image";
import { cn } from "@/lib/cn";
import { useFocusPull } from "./useFocusPull";

/**
 * FullBleedFigure — Figure's edge-to-edge sibling.
 * Spec: COMPONENTS.md §6.
 *
 * Kept separate from `Figure` rather than folded in as a variant because
 * its layout behaviour is genuinely different: it does not reserve its own
 * aspect ratio — it fills whatever height its parent section establishes
 * (`min-h-dvh`, a fixed `vh`, or `h-full`) via absolute positioning, the same
 * way `Hero`'s own media layer works. `radius-0` always; only contained
 * photographs round their corners (DESIGN_SYSTEM.md §6).
 *
 * The caller's section must be `position: relative` (or `isolate`) with an
 * explicit height — this component has no height of its own to give it.
 */

const scrims = {
  none: null,
  bottom: "bg-gradient-to-t from-ink/85 from-0% via-ink/45 via-40% to-transparent to-75%",
  full: "bg-ink/35",
};

export function FullBleedFigure({
  src,
  alt,
  focalPoint = "center",
  scrim = "none",
  caption,
  focusPull = false,
  priority = false,
  sizes = "100vw",
  className,
}) {
  if (process.env.NODE_ENV !== "production" && !alt && alt !== "") {
    console.warn(
      `[FullBleedFigure] missing alt text for ${src} (CREATIVE_DIRECTION.md §4.1).`,
    );
  }

  const { ref, blurred } = useFocusPull({ enabled: focusPull && !priority });

  return (
    <div className={cn("absolute inset-0", className)}>
      <Image
        ref={ref}
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        style={{ objectPosition: focalPoint }}
        className={cn(
          "h-full w-full object-cover",
          "transition-[filter] duration-600 ease-focus",
          blurred ? "blur-[8px]" : "blur-none",
        )}
      />
      {scrims[scrim] && (
        <div aria-hidden="true" className={cn("absolute inset-0", scrims[scrim])} />
      )}
      {caption && (
        <div className="absolute inset-x-0 bottom-0 z-10 p-5 text-caption text-paper md:p-8 lg:p-12">
          {caption}
        </div>
      )}
    </div>
  );
}
