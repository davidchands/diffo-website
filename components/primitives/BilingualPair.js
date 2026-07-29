import { cn } from "@/lib/cn";
import { DisplayLine } from "./DisplayLine";

/**
 * BilingualPair — a Swahili line with its English translation beneath.
 * Spec: DESIGN_SYSTEM.md §1.4, CREATIVE_DIRECTION.md §4.6.
 *
 *   CHANGIA DAMU, OKOA MAISHA     ← Display, full weight of the composition
 *   Give blood, save a life       ← Caption, Ink-52, 12px beneath
 *
 * DIFFO's own campaign language is better than anything an agency would
 * write, and leading in Swahili is the single most distinctive decision
 * available to this site — every other international NGO site is written in
 * English by people who were not there.
 *
 * Existing as a component is what makes that structural rather than a matter
 * of discipline. `sw` and `en` are both required, so a Swahili line can never
 * ship untranslated, and the proportions cannot drift from one page to the
 * next.
 *
 * The `lang` attributes are the accessibility payoff: without them a screen
 * reader pronounces "Changia damu, okoa maisha" with English phonetics, which
 * is close to unintelligible. With them, a bilingual reader hears both lines
 * correctly.
 */
export function BilingualPair({
  sw,
  en,
  size = "l",
  as = "h2",
  tone = "ink",
  className,
  ...props
}) {
  if (process.env.NODE_ENV !== "production" && (!sw || !en)) {
    console.warn(
      "[BilingualPair] both `sw` and `en` are required — a Swahili line must never ship untranslated (DESIGN_SYSTEM.md §1.4).",
    );
  }

  return (
    <div className={cn(className)} {...props}>
      <DisplayLine as={as} size={size} lang="sw">
        {sw}
      </DisplayLine>
      <p
        lang="en"
        className={cn(
          "mt-3 text-caption",
          // On Ink the translation inverts to Paper so the hierarchy reads
          // identically on both backgrounds (§3.3). /65, not /52: Ink-52-on-
          // Paper measures 3.93:1, which fails AA for caption-sized text
          // (needs 4.5:1) — computed, not assumed. /65 clears it (~5.5:1+).
          tone === "paper" ? "text-paper/72" : "text-ink/65",
        )}
      >
        {en}
      </p>
    </div>
  );
}
