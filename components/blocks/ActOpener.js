import { cn } from "@/lib/cn";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { DisplayLine } from "@/components/primitives/DisplayLine";
import { Reveal } from "@/components/primitives/Reveal";

/**
 * ActOpener — the three chapter titles: Chances, Choices, Changes.
 * Spec: HOMEPAGE.md §4 (sections 3, 6, 11), DESIGN_SYSTEM.md §12.5.
 *
 * Not in the original COMPONENTS.md inventory — it is a small, focused
 * addition, justified because the spec requires all three instances to be
 * pixel-identical apart from the word, the eyebrow and the background:
 * "Identical treatment to section 3." A shared component is what guarantees
 * that identity rather than three hand-copied sections drifting apart over
 * time.
 *
 * Deliberately NOT built on `Section` — its sizing is viewport-height-
 * relative (140vh desktop, 100vh mobile, per HOMEPAGE.md §5) with 30vh of
 * air above the word, not the padding-scale rhythm every other section uses.
 * That is the one documented exception to Section owning vertical rhythm.
 *
 * `HOMEPAGE.md` §2 permits pinning act openers via `DESIGN_SYSTEM.md` §12.5
 * — and then explicitly declines to spend that permission: "We are not
 * spending that permission. The act openers use air instead of pinning,
 * which is the more confident choice." This component has no pin, no scroll-
 * jack, and no scale-on-scroll; it only carries the standard entrance.
 *
 * `data-act-boundary` marks this element for `ProgressRail`, which discovers
 * all three instances generically at mount rather than being told where they
 * are — see ProgressRail.js.
 */
const backgrounds = {
  paper: "bg-paper text-ink",
  ink: "bg-ink text-paper",
};

export function ActOpener({ word, eyebrow, actNumber, background = "paper" }) {
  return (
    <section
      data-act-boundary={actNumber}
      className={cn(
        "flex min-h-[100dvh] flex-col lg:min-h-[140dvh]",
        backgrounds[background],
      )}
    >
      {/* The emptiness is the design (HOMEPAGE.md §3): a fast scroll passes
          it as a beat of silence, a slow one reads it as a chapter title.
          140vh minus this 30vh of air is still far more than the content
          needs, so the remainder falls naturally below as ordinary page
          flow — no vertical centring math required. */}
      <div className="h-0 md:h-[30vh]" aria-hidden="true" />

      <Container>
        {/* Reveal, not a bare `diffo-rise` class: this section is nowhere
            near the fold, and `diffo-rise` alone fires on mount, not on
            scroll — see Reveal.js for why that silently never played for
            any of the three act openers. */}
        <Reveal delay={0}>
          {/* A real heading, not a decorative paragraph: "Chances / Choices /
              Changes" are the page's three chapter titles, and a screen-reader
              user navigating by heading should find them exactly where a
              sighted reader would — announcing the same three-act structure
              the progress rail shows visually. */}
          <DisplayLine as="h2" size="xl" className="max-w-[9ch]">
            {word}
          </DisplayLine>
        </Reveal>
        <Reveal delay={60}>
          <Eyebrow
            className={cn(
              "mt-6",
              // Bumped from /52 to /65: measured contrast of Ink-52-on-Paper
              // is 3.93:1, which fails AA for text this size (needs 4.5:1) —
              // /65 clears it with margin (~5.5:1+). See the audit note in
              // DESIGN_SYSTEM.md §3.3, which had overstated this pairing.
              background === "ink" ? "text-paper/65" : "text-ink/65",
            )}
          >
            {eyebrow}
          </Eyebrow>
        </Reveal>
      </Container>
    </section>
  );
}
