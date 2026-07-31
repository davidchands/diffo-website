import { getImageProps } from "next/image";

import { cn } from "@/lib/cn";
import { Container } from "@/components/layout/Container";
import { DisplayLine } from "@/components/primitives/DisplayLine";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { BilingualPair } from "@/components/primitives/BilingualPair";
import { IrisReveal } from "./IrisReveal";

/**
 * Hero — the opening of every page.
 * Spec: COMPONENTS.md §4, HOMEPAGE.md §4.1, DESIGN_SYSTEM.md §1–§4.
 *
 * A Server Component. Only the iris veil is client-side, so the hero's
 * markup, fonts and image all arrive in the initial HTML — which matters
 * because this is the LCP element on every route and the binding constraint
 * is a 2.5s LCP on 3G (HOMEPAGE.md §7).
 *
 * Four variants and no more, per the inventory's four-variant ceiling:
 *
 *   iris   — homepage only. Full-bleed, opens with the iris, three lines.
 *   full   — pillar pages, /wall. Full-bleed photograph, type on a scrim.
 *   split  — /events, /join, /about. Type left on Paper, photograph right.
 *   plain  — /impact, /contact, legal. Type only; signals the register
 *            change to evidence and function by dropping photography.
 */

/* --------------------------------------------------------------------------
   Media
   -------------------------------------------------------------------------- */

/**
 * Art direction, not cropping.
 *
 * The homepage uses the wide beach gathering on desktop and the girl on the
 * floodlit pitch on mobile — two different photographs chosen for their
 * orientation, because cropping one landscape frame for phones would waste
 * both (HOMEPAGE.md §4.1).
 *
 * `getImageProps` + <picture> is the pattern Next documents for this. It
 * keeps next/image's optimisation and generated srcSets while letting the
 * browser choose a source by media query, so the unused photograph is never
 * downloaded — which two <Image> elements toggled with `hidden` would not
 * achieve, since a display:none image is still fetched.
 *
 * `quality` is deliberately not passed. Next 16 defaults `images.qualities`
 * to [75] and silently coerces anything else, so passing 80 here would look
 * like it worked and quietly do nothing (ARCHITECTURE.md §9).
 *
 * LOADING PRIORITY. The hero is the LCP element on every route, and LCP under
 * 2.5s on 3G is the binding constraint on the whole design. Two Next 16
 * specifics decide how that is expressed:
 *
 *   · `priority` is deprecated in Next 16. Passing it does nothing at all —
 *     it produces no attribute and no warning, so a hero carrying it would
 *     silently ship with no priority hint whatsoever.
 *   · `preload` is the named replacement, but the docs rule it out for
 *     exactly this case: it must not be used "when you have multiple images
 *     that could be the LCP element depending on the viewport", which is the
 *     definition of art direction. It would emit a <link rel=preload> for a
 *     frame most visitors never display.
 *
 * So: `loading: "eager"` to defeat the lazy default, and `fetchPriority:
 * "high"` to raise it in the queue. Only one <source> ever matches, so
 * eager loading here fetches one photograph, not two.
 */
function HeroMedia({ media, sizes, className }) {
  if (!media?.desktop) return null;

  const { desktop, mobile, alt } = media;
  const common = {
    alt,
    sizes,
    loading: "eager",
    fetchPriority: "high",
  };

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, ...desktop });

  // When no mobile frame is supplied the desktop one is used at every width.
  // Falling back is correct; silently cropping would not be.
  // `alt` is pulled out of the returned props and passed explicitly rather
  // than arriving via the spread. Functionally identical, but it keeps the
  // alt text visible to both a reader and the jsx-a11y lint rule, which
  // cannot see inside a spread — and silencing that rule on every hero image
  // is exactly how a missing alt eventually ships.
  const {
    props: { srcSet: mobileSrcSet, alt: resolvedAlt, focalPoint: _focalPoint, ...rest },
  } = getImageProps({ ...common, ...(mobile ?? desktop) });

  /**
   * `focalPoint`, added after Figure/FullBleedFigure already supported it —
   * Hero's media renderer was built first and simply never grew the same
   * capability, which went unnoticed until a real page (Education) needed
   * to bias the crop away from a source photo's Instagram-app-chrome
   * artifact at the top of the frame (content/photos.js's `edu-textbooks`
   * entry).
   *
   * KNOWN LIMITATION, stated rather than silently accepted: `<picture>`'s
   * `<source>` elements only ever affect which *image resource* the single
   * `<img>` loads — the `<img>`'s own attributes, including this inline
   * `object-position`, are shared across whichever source wins. If a future
   * hero supplies genuinely different desktop and mobile photographs that
   * each need a *different* focal point, one of the two breakpoints will
   * get the wrong crop bias. Today's two callers don't hit this: the
   * homepage's desktop/mobile pair need no custom focal point at all, and
   * Education has no separate mobile image, so `mobile ?? desktop` always
   * resolves to the one photo either way. Solving the general case would
   * need per-breakpoint CSS custom properties; not built until a real hero
   * actually needs two different focal points at once.
   */
  const focalPoint = (mobile ?? desktop).focalPoint ?? "center";

  return (
    <picture>
      {mobile && <source media="(min-width: 768px)" srcSet={desktopSrcSet} />}
      <source srcSet={mobile ? mobileSrcSet : desktopSrcSet} />
      <img
        {...rest}
        alt={resolvedAlt}
        style={{ objectPosition: focalPoint }}
        className={cn("h-full w-full object-cover", className)}
      />
    </picture>
  );
}

/**
 * Scrims (DESIGN_SYSTEM.md §3.5).
 *
 * Text over photography always sits on a scrim, never on a bare image and
 * never with a text-shadow — text-shadow on a photograph is the cheapest
 * looking effect in web design.
 *
 * These values are a floor, not a guarantee. Contrast has to be re-checked
 * against each individual photograph: a hero set over a bright sky needs more
 * than one set over the floodlit pitch at night.
 */
const scrims = {
  none: null,
  /**
   * The default, and the right one for almost every full-bleed hero: Hero
   * bottom-aligns its content, so the protection belongs where the type is.
   *
   * These numbers are measured, not chosen by eye. Sampling the brightest
   * pixels behind the lead line on the homepage photograph gives a relative
   * luminance of 0.74; Paper text needs the composited background at or below
   * 0.17 to clear 4.5:1, which takes roughly 80% ink. A flat 35% tint gave
   * 1.88:1 in the worst case — a clear AA failure — which is what prompted
   * this.
   *
   * A gradient rather than a flat fill because it buys that protection only
   * at the bottom: the sky, the horizon and the ocean at the top of the frame
   * stay untouched, so the photograph still reads as a photograph.
   *
   * It reaches 70% of the way up because the Display XL headline block is
   * tall — the top of "Chances." sits around 58% from the bottom.
   */
  bottom:
    "bg-gradient-to-t from-ink/92 from-0% via-ink/76 via-50% to-ink/52 to-100%",
  /** Flat tint, for a hero whose type is centred rather than bottom-aligned.
   *  Not sufficient on its own over a bright photograph — see above. */
  full: "bg-ink/35",
};

const heights = {
  full: "min-h-dvh",
  "three-quarter": "min-h-[75dvh]",
  auto: "",
};

/* --------------------------------------------------------------------------
   Hero
   -------------------------------------------------------------------------- */

export function Hero({
  variant = "full",
  eyebrow,
  headline,
  headlineSize,
  bilingual,
  lead,
  actions,
  media,
  scrim = "bottom",
  height,
  scrollCue = false,
  className,
}) {
  const isPlain = variant === "plain";
  const isSplit = variant === "split";
  const isFullBleed = variant === "iris" || variant === "full";

  // Sensible defaults per variant, still overridable. Full-bleed heroes fill
  // the viewport; split and plain size to their content, because forcing a
  // viewport-height hero onto a page whose job is to get to the point wastes
  // the visitor's first screen.
  const resolvedHeight = height ?? (isFullBleed ? "full" : "auto");
  const resolvedSize = headlineSize ?? (variant === "iris" ? "xl" : "l");

  // On a photograph the type is Paper; on Paper it is Ink. Everything
  // downstream — the lead, the bilingual translation, the scroll cue —
  // follows from this one value rather than being set piecemeal.
  const onMedia = isFullBleed && media;
  const tone = onMedia ? "paper" : "ink";

  /**
   * The headline is the page's single <h1>.
   *
   * When a bilingual pair is present the Swahili line *is* the heading, so
   * BilingualPair renders the h1 and the plain headline is not repeated —
   * two h1s, or an h1 competing with a visually larger non-heading, both
   * break the document outline.
   */
  const heading = bilingual ? (
    <BilingualPair
      as="h1"
      size={resolvedSize}
      sw={bilingual.sw}
      en={bilingual.en}
      tone={tone}
      className="diffo-rise"
      style={{ "--rise-delay": "80ms" }}
    />
  ) : (
    headline && (
      <DisplayLine
        as="h1"
        size={resolvedSize}
        className="diffo-rise"
        style={{ "--rise-delay": "80ms" }}
      >
        {headline}
      </DisplayLine>
    )
  );

  /* Stagger: 60ms between siblings, four items maximum (§12.3). Eyebrow,
     heading, lead, actions — exactly four. */
  const content = (
    <div
      className={cn(
        "flex flex-col items-start",
        // Display headlines hang left across columns 1–9 and run long;
        // prose sits at the reading measure. Never centred (§4.2).
        isSplit ? "max-w-[560px]" : "max-w-[900px]",
      )}
    >
      {eyebrow && (
        <Eyebrow
          className={cn(
            "diffo-rise mb-6",
            // /65, not /52: Ink-52-on-Paper measures 3.93:1, which fails AA
            // for text this size (needs 4.5:1) — a real contrast bug caught
            // by computing it rather than trusting the figure
            // DESIGN_SYSTEM.md §3.3 had claimed. /65 clears it (~5.5:1+).
            tone === "paper" ? "text-paper/72" : "text-ink/65",
          )}
          style={{ "--rise-delay": "0ms" }}
        >
          {eyebrow}
        </Eyebrow>
      )}

      {heading}

      {lead && (
        <p
          className={cn(
            "diffo-rise mt-8 max-w-[560px] text-lead",
            tone === "paper" ? "text-paper/85" : "text-ink/72",
          )}
          style={{ "--rise-delay": "140ms" }}
        >
          {lead}
        </p>
      )}

      {actions && (
        <div
          className="diffo-rise mt-10 flex flex-wrap items-center gap-4"
          style={{ "--rise-delay": "200ms" }}
        >
          {actions}
        </div>
      )}
    </div>
  );

  /* ---- plain: type only, no photograph ---------------------------------- */
  if (isPlain) {
    return (
      <section
        className={cn(
          "relative bg-paper text-ink",
          heights[resolvedHeight],
          "pt-24 pb-24 md:pt-32 md:pb-32",
          className,
        )}
      >
        <Container>{content}</Container>
      </section>
    );
  }

  /* ---- split: type left on Paper, contained photograph right ------------ */
  if (isSplit) {
    return (
      <section
        className={cn(
          "relative bg-paper text-ink",
          heights[resolvedHeight],
          "pt-24 pb-24 md:pt-32 md:pb-32",
          className,
        )}
      >
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">{content}</div>
            {media && (
              <div className="lg:col-span-6 lg:col-start-7">
                {/* Contained images take radius-md; only full-bleed is
                    square-cornered (§6). aspect-* reserves the ratio before
                    load, which is how CLS stays at 0. */}
                <div className="diffo-rise aspect-[4/5] overflow-hidden rounded-md md:aspect-[3/2]">
                  <HeroMedia
                    media={media}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>
    );
  }

  /* ---- iris / full: full-bleed photograph, type on a scrim -------------- */
  return (
    <section
      className={cn(
        // bg-ink, not transparent: it is what the iris veil dissolves into,
        // and what shows if a photograph fails to load.
        "relative flex items-end overflow-hidden bg-ink text-paper",
        heights[resolvedHeight],
        className,
      )}
    >
      {/* Layering is done with natural paint order, not negative z-index:
          media (positioned, no z-index) sits above the section background,
          content at z-10 above that, the iris veil at z-20 above everything.

          A negative z-index here paints the photograph *behind* the section's
          own bg-ink and renders the hero solid black — which is precisely
          what it did before this was changed. Keeping every layer at zero or
          above avoids the whole class of bug. */}
      <div className="absolute inset-0">
        <HeroMedia media={media} sizes="100vw" />
        {scrims[scrim] && (
          <div
            aria-hidden="true"
            className={cn("absolute inset-0", scrims[scrim])}
          />
        )}
      </div>

      {variant === "iris" && <IrisReveal />}

      <Container className="relative z-10 pt-32 pb-20 md:pb-28">
        {content}
      </Container>

      {scrollCue && (
        <div
          // Decorative. The scroll affordance is the page itself; this is a
          // hint, and announcing "scroll down" to a screen reader user who is
          // already navigating by heading is noise.
          aria-hidden="true"
          className="diffo-rise pointer-events-none absolute inset-x-0 bottom-8 z-10 flex justify-center"
          style={{ "--rise-delay": "600ms" }}
        >
          {/* Stands in for the iris glyph until the vector logo lands. */}
          <span className="block h-3 w-3 rounded-full border border-paper/60" />
        </div>
      )}
    </section>
  );
}
