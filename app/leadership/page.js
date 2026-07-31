import { Hero } from "@/components/blocks/Hero";
import { Section } from "@/components/layout/Section";
import { Figure } from "@/components/media/Figure";
import { PillarHandoff } from "@/components/blocks/PillarHandoff";
import { ProgramList } from "@/components/collections/ProgramList";
import { Faq } from "@/components/collections/Faq";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { DisplayLine } from "@/components/primitives/DisplayLine";
import { Prose } from "@/components/primitives/Prose";
import { TextLink } from "@/components/primitives/TextLink";
import { Reveal } from "@/components/primitives/Reveal";
import { getPhoto } from "@/lib/content";
import { programsByPillar } from "@/content/programs";
import { mission, values } from "@/content/organization";
import { site } from "@/content/site";

/**
 * /leadership — the first pillar page.
 * Spec: SITEMAP.md §4 ("Overview" tier — cinematic, huge type, full-bleed").
 *
 * Same discipline as the homepage's Leadership section and the rest of this
 * project: real content where it exists (DIFFO ORG PROFILE.docx's mission
 * and values), no fabricated number or quote where it doesn't. The Swahili
 * line HOMEPAGE.md §7 and §9 flagged as blocked for this pillar specifically
 * is still blocked — the org profile document doesn't supply one either —
 * so this hero, like the homepage's, is English-only rather than invented.
 */
export const metadata = {
  title: "Leadership",
  description:
    "Fostering the spirit of enthusiasm among youth through proper leadership skills: mentorship, youth recognition, and the belief that young people are the source of positive change.",
};

export default function LeadershipPage() {
  const programs = programsByPillar("leadership");

  return (
    <>
      <Hero
        variant="full"
        eyebrow="Leadership"
        headline="Lead now."
        lead="To foster the spirit of enthusiasm among youth through proper leadership skills."
        actions={
          <TextLink href="#programs" variant="inverse">
            See how
          </TextLink>
        }
        // FIX (repeated-image audit): the homepage's own Leadership section
        // already uses leadership-handshake as its anchor photo for this
        // pillar (HOMEPAGE.md §7's specified image). Reusing it again as
        // this page's own hero meant a visitor clicking through from the
        // homepage saw the exact same frame twice in a row. This page gets
        // its own photo instead.
        //
        // FIX (zoom report): volunteer-portrait (1080×1358, a portrait crop)
        // used to carry this hero. A `full` hero is `min-h-dvh` — full
        // viewport height at whatever width the screen is — and covering a
        // wide, short desktop viewport with a narrow, tall source photo
        // forces object-fit: cover to blow the image up until its width
        // matches the screen, cropping away more than half its height in
        // the process. That's what read as "too zoomed in": not a framing
        // choice, but an aspect-ratio mismatch that gets worse the wider the
        // screen. discussion-circle is a landscape photo (4320×3276), much
        // closer to a desktop viewport's own proportions, so covering the
        // same full-bleed frame needs far less cropping. volunteer-portrait
        // moves to the section below, where its portrait shape is the right
        // fit rather than the wrong one.
        media={{
          alt: getPhoto("discussion-circle").alt,
          desktop: {
            src: getPhoto("discussion-circle").src,
            width: getPhoto("discussion-circle").width,
            height: getPhoto("discussion-circle").height,
          },
        }}
      />

      {/* What we believe — Vision + the mission point this pillar answers
          most directly, transcribed from DIFFO ORG PROFILE.docx. */}
      <Section background="paper" rhythm="standard">
        <Reveal>
          <Eyebrow className="text-ink/65">What we believe</Eyebrow>
        </Reveal>
        <Reveal delay={60}>
          <DisplayLine as="h2" size="m" className="mt-4 max-w-[22ch]">
            Youth are the source of positive change, not its audience.
          </DisplayLine>
        </Reveal>
        <Reveal delay={120}>
          <Prose className="mt-6 max-w-[60ch] text-ink/72">{mission[2]}</Prose>
        </Reveal>
      </Section>

      {/* What this looks like, a real photograph, honestly captioned.
          A DIFFO volunteer, boxed rather than full-bleed: a portrait photo
          reads naturally in a contained column (see the note on the hero
          above for why it doesn't as an edge-to-edge band). Replaces
          football-medal, which is a better fit for the Programs it now
          illustrates nowhere near here. */}
      <Section background="paper-2" rhythm="standard">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow className="text-ink/65">What this looks like</Eyebrow>
            </Reveal>
            <Reveal delay={60}>
              <DisplayLine as="h2" size="m" className="mt-4 max-w-[18ch]">
                Real people, not a stock photo.
              </DisplayLine>
            </Reveal>
            <Reveal delay={120}>
              <Prose className="mt-6 max-w-none text-ink/72">
                Every DIFFO program is run by young volunteers, not paid
                staff. {getPhoto("volunteer-portrait").caption}
              </Prose>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal delay={80}>
              <Figure
                src={getPhoto("volunteer-portrait").src}
                alt={getPhoto("volunteer-portrait").alt}
                width={getPhoto("volunteer-portrait").width}
                height={getPhoto("volunteer-portrait").height}
                ratio="4:5"
                focusPull
                sizes="(min-width: 1024px) 50vw, 100vw"
                scrim="bottom"
              />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Programs — real, named, from the org's own profile. */}
      <Section background="paper" rhythm="standard">
        <div id="programs" className="scroll-mt-16 lg:scroll-mt-[72px]">
          <Reveal>
            <Eyebrow className="text-ink/65">Programs</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <DisplayLine as="h2" size="m" className="mt-4 max-w-[24ch]">
              Where leadership actually happens.
            </DisplayLine>
          </Reveal>
          <div className="mt-10">
            <ProgramList programs={programs} />
          </div>
        </div>
      </Section>

      {/* How we operate — values transcribed from the org profile. Fits
          Leadership more than any other pillar: this is the org's own
          account of how it leads itself. */}
      <Section background="ink" rhythm="compact">
        <Reveal>
          <Eyebrow className="text-paper/65">How {site.name} operates</Eyebrow>
        </Reveal>
        <div className="mt-8 grid gap-10 md:grid-cols-3">
          <Reveal delay={60}>
            <h3 className="font-sans text-heading font-semibold text-paper">
              Values
            </h3>
            <ul className="mt-3 flex flex-col gap-1.5 text-body text-paper/72">
              {values.practiced.map((value) => (
                <li key={value}>{value}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <h3 className="font-sans text-heading font-semibold text-paper">
              Guiding principles
            </h3>
            <ul className="mt-3 flex flex-col gap-1.5 text-body text-paper/72">
              {values.guidingPrinciples.map((principle) => (
                <li key={principle}>{principle}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={180}>
            <h3 className="font-sans text-heading font-semibold text-paper">
              We believe
            </h3>
            <ul className="mt-3 flex flex-col gap-1.5 text-body text-paper/72">
              {values.beliefs.map((belief) => (
                <li key={belief}>{belief}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* FAQ, honest answers only, matching the pattern on /education and
          /events for consistency across pillar pages. */}
      <Section background="paper" rhythm="standard">
        <Reveal>
          <Eyebrow className="text-ink/65">Questions</Eyebrow>
        </Reveal>
        <Faq
          items={[
            {
              q: "Do I need experience to take part?",
              a: "No. The Inside Story and Let's Talk Show are both built around real young people telling real stories, not credentialed speakers.",
            },
            {
              q: "Is this only for people who want to speak publicly?",
              a: "No. Most of what happens here is behind the scenes: research, outreach, setup. Not everyone needs to be on a mic.",
            },
            {
              q: "How do I get involved?",
              a: "Through the Join form. Tell us which of these two programs interests you and we'll follow up on WhatsApp.",
            },
          ]}
        />
      </Section>

      <PillarHandoff next={{ href: "/education", label: "Education" }} />
    </>
  );
}
