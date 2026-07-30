import { Hero } from "@/components/blocks/Hero";
import { Section } from "@/components/layout/Section";
import { PillarHandoff } from "@/components/blocks/PillarHandoff";
import { ProgramList } from "@/components/collections/ProgramList";
import { Gallery } from "@/components/collections/Gallery";
import { EmptyState } from "@/components/blocks/EmptyState";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { DisplayLine } from "@/components/primitives/DisplayLine";
import { Reveal } from "@/components/primitives/Reveal";
import { programs } from "@/content/programs";
import { wallPhotos } from "@/content/photos";

/**
 * /events — SITEMAP.md's "the Store": the only place a visitor can obtain
 * something concrete, formatted like a programme rather than a blog feed.
 *
 * No specific dated, confirmed upcoming event exists (the same real
 * blocker the homepage's "What's next" section already states honestly —
 * SITEMAP.md §9: "are there upcoming events to list at launch?"). This page
 * does not invent one. What it can state as fact, from DIFFO ORG
 * PROFILE.docx, is what DIFFO actually runs on a recurring basis — six
 * named programs — which is real, useful content even without a specific
 * date attached, and the designed empty state HOMEPAGE.md §10 specifies
 * covers the "nothing scheduled" case identically to the homepage.
 */
export const metadata = {
  title: "Events",
  description:
    "What DIFFO actually runs — six recurring programs — plus every gathering photographed so far.",
};

export default function EventsPage() {
  return (
    <>
      <Hero
        variant="plain"
        eyebrow="Events"
        headline={["Chances", "happen here."]}
        lead="Not a history. Six real programs, running now, and every gathering we've photographed along the way."
      />

      <Section background="paper" rhythm="standard">
        <Reveal>
          <Eyebrow className="text-ink/65">Upcoming</Eyebrow>
        </Reveal>
        <div className="mt-6">
          <EmptyState
            message="Nothing scheduled this month."
            actionLabel="Join as a volunteer"
            actionHref="/join"
          />
        </div>
      </Section>

      <Section background="paper-2" rhythm="standard">
        <Reveal>
          <Eyebrow className="text-ink/65">Recurring programs</Eyebrow>
        </Reveal>
        <Reveal delay={60}>
          <DisplayLine as="h2" size="m" className="mt-4 max-w-[22ch]">
            What actually happens.
          </DisplayLine>
        </Reveal>
        <div className="mt-10">
          <ProgramList programs={programs} />
        </div>
      </Section>

      <Section background="paper" rhythm="standard" container="bleed">
        <h2 className="sr-only">Every gathering, photographed</h2>
        <Gallery photos={wallPhotos} viewAllLabel="See every photograph" />
      </Section>

      <PillarHandoff next={{ href: "/impact", label: "Impact" }} />
    </>
  );
}
