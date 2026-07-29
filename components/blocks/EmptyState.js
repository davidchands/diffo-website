import { DisplayLine } from "@/components/primitives/DisplayLine";
import { TextLink } from "@/components/primitives/TextLink";
import { Reveal } from "@/components/primitives/Reveal";

/**
 * EmptyState — a designed empty state, not an improvised one.
 * Spec: HOMEPAGE.md §10, COMPONENTS.md §13.
 *
 * Required reading before anyone is tempted to invent a plausible-looking
 * fallback: **"an events strip showing three dead dates from last year
 * destroys more credibility than having no events page at all."** This
 * component exists so that the honest answer — nothing is scheduled — reads
 * as a deliberate design decision at full section scale, not as a bug.
 *
 * `message` carries the statement at Display M. The action renders as a
 * normal `TextLink` beneath it rather than trailing inline at Display-M
 * scale: HOMEPAGE.md's own prose sets the whole line — sentence plus arrow —
 * at Display M, but a Display-M-sized arrow glyph sitting mid-sentence does
 * not actually read as an arrow at that size. Rendering the CTA on its own
 * line, at its normal size, is the readable version of the same idea.
 */
export function EmptyState({ message, actionLabel, actionHref, as = "h2" }) {
  return (
    // Widened from max-w-[20ch]: at 20 characters, both the message and a
    // 19-character action label ("Join as a volunteer") were forced into
    // cramped, awkward wraps. 32ch gives both room without approaching a
    // full paragraph measure.
    <div className="max-w-[32ch]">
      {/* Reveal, not a bare `diffo-rise` class — see Reveal.js: this section
          is well below the fold, and the CSS class alone fires on mount,
          which meant this content had already "animated in" invisibly
          before anyone scrolled anywhere near it. */}
      <Reveal>
        {/* A real heading by default: in this section, the message IS the
            primary content, and it should be reachable the same way every
            other section's main point is (as="p" is available for a case
            where the heading role is already spoken for elsewhere). */}
        <DisplayLine as={as} size="m">
          {message}
        </DisplayLine>
      </Reveal>
      {actionLabel && actionHref && (
        <Reveal delay={80} className="mt-6">
          <TextLink href={actionHref}>{actionLabel}</TextLink>
        </Reveal>
      )}
    </div>
  );
}
