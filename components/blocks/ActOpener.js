import { cn } from "@/lib/cn";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { DisplayLine } from "@/components/primitives/DisplayLine";
import { Reveal } from "@/components/primitives/Reveal";

/**
 * ActOpener — the three chapter titles: Chances, Choices, Changes.
 * Spec: HOMEPAGE.md §4 (sections 3, 6, 11), DESIGN_SYSTEM.md §12.5, §13.1.
 *
 * Not in the original COMPONENTS.md inventory — it is a small, focused
 * addition, justified because the spec requires all three instances to be
 * pixel-identical apart from the word, the eyebrow and the background:
 * "Identical treatment to section 3." A shared component is what guarantees
 * that identity rather than three hand-copied sections drifting apart over
 * time.
 *
 * FIX (user report — "huge gap from the acts to the content, especially on
 * mobile"): this originally forced `min-h-[100dvh] / lg:min-h-[140dvh]` with
 * 30vh of manufactured empty space above the word — a full screen (or more)
 * per act opener, three times down the page, with almost nothing in it. The
 * idea ("air signals confidence") was sound at the level of a still image;
 * in an actual scrolling session it reads as three long, empty pauses,
 * worst on a phone where 100dvh is the *entire* visible screen and a
 * visitor has to scroll past a nearly blank one to reach anything else.
 *
 * Now built directly on `Section`'s own `act` rhythm (128/160/200px desktop,
 * 96/128/160px... — DESIGN_SYSTEM.md §13.1's generic scale, already tuned
 * and already used elsewhere) instead of a bespoke viewport-height
 * treatment. That removes the "one documented exception to Section owning
 * vertical rhythm" this component used to be — one less thing to keep
 * consistent by hand — and it still reads as an unmistakable chapter break:
 * generous air, full-viewport-scale type, just not a forced empty room.
 *
 * Eyebrow now sits *above* the word, not beneath it — matching every other
 * section on the page (Hero, Leadership, "What's next"). The original
 * order was the one place on the page that reversed that hierarchy for no
 * stated reason.
 *
 * `HOMEPAGE.md` §2 permits pinning act openers via `DESIGN_SYSTEM.md` §12.5
 * — and then explicitly declines to spend that permission: "We are not
 * spending that permission." This component still has no pin, no
 * scroll-jack, and no scale-on-scroll; it only carries the standard
 * entrance.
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
    <Section
      as="section"
      rhythm="act"
      background={background}
      data-act-boundary={actNumber}
    >
      <Reveal delay={0}>
        <Eyebrow
          className={cn(
            "mb-6",
            // /65, not /52: Ink-52-on-Paper measures 3.93:1, which fails
            // AA for text this size (needs 4.5:1) — computed, not assumed.
            background === "ink" ? "text-paper/65" : "text-ink/65",
          )}
        >
          {eyebrow}
        </Eyebrow>
      </Reveal>
      <Reveal delay={60}>
        {/* A real heading, not a decorative paragraph: "Chances / Choices /
            Changes" are the page's three chapter titles, and a screen-reader
            user navigating by heading should find them exactly where a
            sighted reader would — announcing the same three-act structure
            the progress rail shows visually. */}
        <DisplayLine as="h2" size="xl" className="max-w-[9ch]">
          {word}
        </DisplayLine>
      </Reveal>
    </Section>
  );
}
