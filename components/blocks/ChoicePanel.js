import { Figure } from "@/components/media/Figure";
import { DisplayLine } from "@/components/primitives/DisplayLine";
import { Prose } from "@/components/primitives/Prose";
import { Button } from "@/components/primitives/Button";
import { Reveal } from "@/components/primitives/Reveal";

/**
 * ChoicePanel — one of the three doors: Volunteer, Give, Partner.
 * Spec: COMPONENTS.md §13, HOMEPAGE.md §15, SITEMAP.md §4.
 *
 * Photograph, a Display M verb, one line, one button. **Equal weight,
 * always** — the moment one door is visually larger or louder than the
 * other two, the site quietly becomes a fundraising funnel, which is exactly
 * the posture the whole creative direction argues against. That is why this
 * is one component instantiated three times with different props, rather
 * than a special "Give" layout and two lesser siblings.
 *
 * Only one of the three instances should ever be passed
 * `buttonVariant="primary"` — the single Primary button permitted per screen
 * (DESIGN_SYSTEM.md §8.1), reserved for the page's highest-ranked
 * conversion. The other two take `"secondary"`.
 */
export function ChoicePanel({ media, verb, body, action, buttonVariant = "secondary" }) {
  return (
    // Reveal, not a bare `diffo-rise` class on the Figure alone — see
    // Reveal.js: below-the-fold `diffo-rise` fires on mount, not on scroll,
    // so this panel was never actually seen animating in. The whole panel
    // rises as one block (photo, verb, body, button together — "one door"),
    // rather than staggering each line separately.
    <Reveal as="div" className="flex flex-col">
      <Figure
        src={media.src}
        alt={media.alt}
        width={media.width}
        height={media.height}
        ratio="4:5"
        focalPoint={media.focalPoint}
        // FIX: this grid switches to 3 columns at `md:` (768px), not
        // `lg:` (1024px) — see the grid in page.js. The old sizes hint
        // claimed 100vw right up to 1024px, so a tablet in the 768–1023px
        // range was downloading a full-viewport-width image for a slot that
        // was actually a third of that.
        sizes="(min-width: 768px) 33vw, 100vw"
      />
      <DisplayLine as="p" size="m" className="mt-6">
        {verb}
      </DisplayLine>
      <Prose className="mt-3 max-w-none text-ink/72">{body}</Prose>
      <Button href={action.href} variant={buttonVariant} className="mt-6 self-start">
        {action.label}
      </Button>
    </Reveal>
  );
}
