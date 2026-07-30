import { Section } from "@/components/layout/Section";
import { DisplayLine } from "@/components/primitives/DisplayLine";
import { TextLink } from "@/components/primitives/TextLink";
import { Button } from "@/components/primitives/Button";
import { Reveal } from "@/components/primitives/Reveal";

/**
 * PillarHandoff — the closing section shared by every pillar page.
 * Spec: SITEMAP.md §7 ("no dead ends. Every product page ends by handing you
 * to another product"), §4 ("Join" as the site's highest-ranked
 * conversion).
 *
 * A small shared component rather than three hand-copied closing sections,
 * because all three pillar pages need the exact same two things in the
 * exact same relationship — a link onward to whichever pillar comes next in
 * the cycle, and the one Primary button on the page — and duplicating that
 * three times is exactly how the three copies quietly drift apart.
 */
export function PillarHandoff({ next }) {
  return (
    <Section background="ink" rhythm="standard">
      <Reveal>
        <DisplayLine as="p" size="m" className="max-w-[20ch]">
          There is room for you here.
        </DisplayLine>
      </Reveal>
      <Reveal delay={80} className="mt-8 flex flex-wrap items-center gap-6">
        <Button href="/join" variant="primary" size="lg">
          Join
        </Button>
        <TextLink href={next.href} variant="inverse">
          {next.label}
        </TextLink>
      </Reveal>
    </Section>
  );
}
