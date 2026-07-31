import { Hero } from "@/components/blocks/Hero";
import { Section } from "@/components/layout/Section";
import { Figure } from "@/components/media/Figure";
import { PillarHandoff } from "@/components/blocks/PillarHandoff";
import { ProgramList } from "@/components/collections/ProgramList";
import { Faq } from "@/components/collections/Faq";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { DisplayLine } from "@/components/primitives/DisplayLine";
import { Prose } from "@/components/primitives/Prose";
import { Reveal } from "@/components/primitives/Reveal";
import { getPhoto } from "@/lib/content";
import { programsByPillar } from "@/content/programs";
import { focusAreas, mission } from "@/content/organization";

/**
 * /health — the third pillar page.
 * Spec: SITEMAP.md §4.
 *
 * "Changia damu, okoa maisha" is DIFFO's other real, usable campaign line
 * (CREATIVE_DIRECTION.md §4.6). This is also the pillar with the most
 * programs (three, per the org profile) and the deepest photographic
 * evidence: the Heroes Among Us blood drive is documented across nine
 * photographs in content/photos.js.
 *
 * FIX (repeated-image audit): the hero used to reuse health-donor, the same
 * photograph the homepage's own Health section already shows, so a visitor
 * clicking through from the homepage saw the identical frame twice in a
 * row. blood-drive-donor is a different photograph of the same real moment
 * (a donor holding up the blood they just gave), not a substitute subject.
 */
export const metadata = {
  title: "Health",
  description:
    "Blood donation, mental health awareness, and reproductive health education for youth. Changia damu, okoa maisha.",
};

const healthFocus = focusAreas.find((area) => area.name === "Health");

export default function HealthPage() {
  const programs = programsByPillar("health");

  return (
    <>
      <Hero
        variant="full"
        bilingual={{ sw: "Changia damu, okoa maisha", en: "Give blood, save a life" }}
        lead="Heroes Among Us: a blood drive with the Tanzania Medical Students' Association, Rotaract and The Voice."
        media={{
          alt: getPhoto("blood-drive-donor").alt,
          desktop: {
            src: getPhoto("blood-drive-donor").src,
            width: getPhoto("blood-drive-donor").width,
            height: getPhoto("blood-drive-donor").height,
          },
        }}
      />

      <Section background="paper" rhythm="standard">
        <Reveal>
          <Eyebrow className="text-ink/65">What we believe</Eyebrow>
        </Reveal>
        <Reveal delay={60}>
          <DisplayLine as="h2" size="m" className="mt-4 max-w-[22ch]">
            {healthFocus.description}
          </DisplayLine>
        </Reveal>
        <Reveal delay={120}>
          <Prose className="mt-6 max-w-[60ch] text-ink/72">{mission[1]}</Prose>
        </Reveal>
      </Section>

      {/* How a drive actually runs, in two real steps. FIX (repeated-image
          audit): this section used to show door-partner, which the
          homepage's own "Partner" door already uses. Registration and the
          check-up are two photographs from the same drive that had no
          prominent placement anywhere else, and showing them in sequence
          (register, then screen, ahead of the "give" moment already shown
          in the hero above) adds real substance rather than just avoiding
          a repeat. */}
      <Section background="paper-2" rhythm="standard">
        <Reveal>
          <Eyebrow className="text-ink/65">How a drive runs</Eyebrow>
        </Reveal>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {[
            { photo: getPhoto("blood-drive-registration"), step: "01", title: "Register" },
            { photo: getPhoto("blood-drive-checkup"), step: "02", title: "Screen" },
          ].map(({ photo, step, title }, index) => (
            <Reveal as="div" key={photo.id} delay={index * 80}>
              <Figure
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                ratio="4:5"
                focusPull
                sizes="(min-width: 768px) 50vw, 100vw"
              />
              <p className="mt-4 text-body">
                <span className="text-ink/52 tabular-nums">{step}</span>{" "}
                <span className="font-medium text-ink">{title}.</span>{" "}
                <span className="text-ink/72">{photo.caption}</span>
              </p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section background="paper" rhythm="standard">
        <Reveal>
          <Eyebrow className="text-ink/65">Programs</Eyebrow>
        </Reveal>
        <Reveal delay={60}>
          <DisplayLine as="h2" size="m" className="mt-4 max-w-[22ch]">
            Three ways we show up.
          </DisplayLine>
        </Reveal>
        <div className="mt-10">
          <ProgramList programs={programs} />
        </div>
      </Section>

      {/* FAQ, honest answers only, matching the pattern on /education,
          /events and /leadership for consistency across pillar pages. */}
      <Section background="paper-2" rhythm="standard">
        <Reveal>
          <Eyebrow className="text-ink/65">Questions</Eyebrow>
        </Reveal>
        <Faq
          items={[
            {
              q: "Who can donate blood at a drive?",
              a: "Screening happens on the day, on site, before anyone donates: that's what the check-up step above is for.",
            },
            {
              q: "Are the mental health talks open to anyone?",
              a: "Yes. The Mental Health Awareness Program is built around open interviews and talks, not a closed session.",
            },
            {
              q: "How do I bring a drive to my school or group?",
              a: "Reach out through the Join form. Tell us roughly how many people and where, and we'll take it from there.",
            },
          ]}
        />
      </Section>

      <PillarHandoff next={{ href: "/leadership", label: "Leadership" }} />
    </>
  );
}

