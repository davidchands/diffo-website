import { Hero } from "@/components/blocks/Hero";
import { Section } from "@/components/layout/Section";
import { VideoFrame } from "@/components/media/VideoFrame";
import { PillarHandoff } from "@/components/blocks/PillarHandoff";
import { ProgramList } from "@/components/collections/ProgramList";
import { Gallery } from "@/components/collections/Gallery";
import { Faq } from "@/components/collections/Faq";
import { EmptyState } from "@/components/blocks/EmptyState";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { DisplayLine } from "@/components/primitives/DisplayLine";
import { Reveal } from "@/components/primitives/Reveal";
import { getVideo } from "@/lib/content";
import { programs } from "@/content/programs";
import { wallPhotos } from "@/content/photos";

/**
 * /events — SITEMAP.md's "the Store": the only place a visitor can obtain
 * something concrete, formatted like a programme rather than a blog feed.
 *
 * No specific dated, confirmed upcoming event exists (the same real
 * blocker the homepage's "What's next" section already states honestly,
 * SITEMAP.md §9: "are there upcoming events to list at launch?"). This page
 * does not invent one. What it can state as fact, from DIFFO ORG
 * PROFILE.docx, is what DIFFO actually runs on a recurring basis: six
 * named programs, which is real, useful content even without a specific
 * date attached, and the designed empty state HOMEPAGE.md §10 specifies
 * covers the "nothing scheduled" case identically to the homepage.
 */
export const metadata = {
  title: "Events",
  description:
    "What DIFFO actually runs (six recurring programs), plus every gathering photographed so far.",
};

const paintNight = getVideo("paint-night");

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

      {/* A gathering in motion, not just in stills. The one place on the
          site where "what a DIFFO evening feels like" is something you can
          actually press play on. */}
      <Section background="paper" rhythm="standard" container="narrow">
        <Reveal>
          <Eyebrow className="text-ink/65">See one for yourself</Eyebrow>
        </Reveal>
        <div className="mt-6">
          <VideoFrame
            src={paintNight.src}
            poster={paintNight.poster}
            posterAlt={paintNight.alt}
            posterWidth={paintNight.posterWidth}
            posterHeight={paintNight.posterHeight}
            caption={paintNight.caption}
          />
        </div>
      </Section>

      <Section background="paper-2" rhythm="standard" container="bleed">
        <h2 className="sr-only">Every gathering, photographed</h2>
        <Gallery photos={wallPhotos} viewAllLabel="See every photograph" />
      </Section>

      {/* FAQ, honest answers only. */}
      <Section background="paper" rhythm="standard">
        <Reveal>
          <Eyebrow className="text-ink/65">Questions</Eyebrow>
        </Reveal>
        <Faq
          items={[
            {
              q: "Do I need to book ahead?",
              a: "For most gatherings, no. Join the WhatsApp group through the Join form and you'll hear about the next one as soon as it's set.",
            },
            {
              q: "Is there a cost to attend?",
              a: "Some programs are completely free to attend, while others may have a small participation fee. When a fee applies, it helps us sustain the program and support other community initiatives, such as Kitabu na Mimi and similar projects. Any applicable costs will always be clearly listed on the event page.",
            },
            {
              q: "Can my school or group host one of these?",
              a: "Yes. Tell us about it through the Join form; Kitabu na Mimi and the Mwanachuo Series are both built to travel.",
            },
          ]}
        />
      </Section>

      <PillarHandoff next={{ href: "/impact", label: "Impact" }} />
    </>
  );
}
