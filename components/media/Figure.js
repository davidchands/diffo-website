"use client";

import Image from "next/image";
import { cn } from "@/lib/cn";
import { useFocusPull } from "./useFocusPull";

/**
 * Figure — the workhorse. Most-used media component on the site.
 * Spec: DESIGN_SYSTEM.md §4.1, COMPONENTS.md §6.
 *
 * A ratio-reserved frame (so CLS stays at 0 — the frame's height is fixed by
 * `ratio` before the image has even started downloading), an optional scrim,
 * an optional caption, and the Focus Pull.
 *
 * Client component — the only reason is `useFocusPull`'s IntersectionObserver.
 * The `<img>` itself is still present in the server-rendered HTML; only the
 * blur behaviour is client-side (ARCHITECTURE.md §4).
 *
 * CAPTIONS ARE NOT OPTIONAL IN PRACTICE. An uncaptioned photograph is
 * decoration; a captioned one is testimony (CREATIVE_DIRECTION.md §4.1). The
 * dev-only warning below exists for the same reason Prose's word-count
 * warning does — a rule stated only in a comment is a rule nobody checks.
 */

const ratios = {
  "3:2": "aspect-[3/2]",
  "4:5": "aspect-[4/5]",
  "16:9": "aspect-[16/9]",
  "1:1": "aspect-square",
  auto: "",
};

const radii = {
  0: "rounded-none",
  md: "rounded-md",
};

/** DESIGN_SYSTEM.md §3.5 — a floor, not a guarantee; re-verify against each
 *  individual photograph, as Hero's scrim comment explains in more detail. */
const scrims = {
  none: null,
  bottom: "bg-gradient-to-t from-ink/85 from-0% via-ink/45 via-40% to-transparent to-75%",
  full: "bg-ink/35",
};

export function Figure({
  src,
  alt,
  width,
  height,
  ratio = "auto",
  radius = "md",
  focalPoint = "center",
  scrim = "none",
  caption,
  focusPull = false,
  sizes = "100vw",
  priority = false,
  className,
  imgClassName,
  ...props
}) {
  if (process.env.NODE_ENV !== "production" && !alt && alt !== "") {
    console.warn(
      `[Figure] missing alt text for ${src} — every photograph on this site is captioned; alt is not optional (CREATIVE_DIRECTION.md §4.1).`,
    );
  }

  // priority images (LCP candidates) never blur — DESIGN_SYSTEM.md §12.6
  // excludes them from the Focus Pull budget for the same reason Hero's
  // image is excluded: they must render sharp and immediately.
  const { ref, blurred } = useFocusPull({ enabled: focusPull && !priority });

  return (
    <figure
      className={cn("relative overflow-hidden", ratios[ratio], radii[radius], className)}
      {...props}
    >
      <Image
        ref={ref}
        src={src}
        alt={alt}
        width={ratio === "auto" ? width : undefined}
        height={ratio === "auto" ? height : undefined}
        fill={ratio !== "auto"}
        sizes={sizes}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        style={{ objectPosition: focalPoint }}
        className={cn(
          "h-full w-full object-cover",
          // 600ms on Focus, per §12.6. Blur is a native CSS filter — unlike
          // the iris's registered custom property, it interpolates without
          // any @property declaration.
          "transition-[filter] duration-600 ease-focus",
          blurred ? "blur-[8px]" : "blur-none",
          imgClassName,
        )}
      />

      {scrims[scrim] && (
        <div aria-hidden="true" className={cn("absolute inset-0", scrims[scrim])} />
      )}

      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 z-10 p-5 text-caption text-paper md:p-8">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
