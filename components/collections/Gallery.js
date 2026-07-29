import Image from "next/image";
import { cn } from "@/lib/cn";
import { TextLink } from "@/components/primitives/TextLink";

/**
 * Gallery — the cumulative-evidence argument, as a component.
 * Spec: COMPONENTS.md §8, HOMEPAGE.md §13, CREATIVE_DIRECTION.md Moment 4.
 *
 * One photograph is an anecdote; every photograph DIFFO has, at once, is
 * undeniable. This is the closing exhibit before the ask.
 *
 * SCOPE: only the `preview` variant used by the homepage is built here —
 * the dense mosaic with a hover caption and a single "see all of it" link.
 * `COMPONENTS.md` §8 also specifies `mosaic` (with filter chips) and `strip`
 * variants, plus a `Lightbox`; those belong to `/wall` and
 * `/events/[slug]`, neither of which exists yet, so building them now would
 * be speculative infrastructure for pages that aren't there to use it.
 *
 * A Server Component — no client boundary at all. The hover reveal is pure
 * CSS (`group-hover`), so there is nothing here that needs to run on the
 * client. On mobile, HOMEPAGE.md §5 specifies "captions on tap, not hover";
 * that interaction belongs to the full `/wall` build (where the Lightbox
 * also lives) and is out of scope for this preview.
 *
 * Deliberately no entrance animation on the tiles (HOMEPAGE.md §13): "the
 * whole mosaic is simply there the moment it enters the viewport. The volume
 * is the effect, and revealing it piece by piece would destroy exactly the
 * impression it exists to create."
 *
 * Native CSS columns produce the mixed-ratio mosaic — not a masonry
 * *library*, which `DESIGN_SYSTEM.md` §15 explicitly bans. Each photograph
 * keeps its own aspect ratio (no cropping), which is what makes the grid
 * read as a mosaic rather than a uniform tile wall.
 */
export function Gallery({ photos, viewAllHref = "/wall", viewAllLabel = "See all of it" }) {
  return (
    <div className="relative">
      <div className="columns-2 gap-2 sm:columns-3 lg:columns-4 xl:columns-5">
        {photos.map((photo, index) => (
          <div
            key={photo.id}
            className={cn(
              // rounded-md: every other contained photograph on the site
              // (Figure's default) gets radius-md per DESIGN_SYSTEM.md §6 —
              // these tiles are contained too, and were the one place that
              // rule was silently skipped, reading as sharper-cornered than
              // everything around it for no documented reason.
              "group relative mb-2 break-inside-avoid overflow-hidden rounded-md",
              // 24 tiles on mobile, per HOMEPAGE.md §5 — the rest are simply
              // not rendered below that breakpoint rather than hidden with
              // `display:none` (which would still cost the download).
              index >= 24 && "hidden sm:block",
            )}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              // Every tile is below the fold by construction — this is the
              // page's last section before the Voice/doors, so none of
              // these are LCP candidates and all of them lazy-load.
              loading="lazy"
              sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              // 60, not the site-wide default of 75: these are small, dense
              // mosaic tiles — the heaviest section on the page by an order
              // of magnitude (HOMEPAGE.md §13) — where lower quality is
              // imperceptible at this display size but the byte savings
              // across 23 images are real. Requires `images.qualities` to
              // list 60 in next.config.mjs, or Next 16 would silently
              // coerce it back up to 75.
              quality={60}
              className="block h-auto w-full"
              style={{ objectPosition: photo.focalPoint }}
            />
            {photo.caption && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-3 opacity-0 transition-opacity duration-[240ms] ease-focus group-hover:opacity-100"
              >
                <p className="text-caption text-paper">{photo.caption}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <TextLink href={viewAllHref}>{viewAllLabel}</TextLink>
      </div>
    </div>
  );
}
