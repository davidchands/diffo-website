import { Hero } from "@/components/blocks/Hero";
import { Section } from "@/components/layout/Section";
import { Figure } from "@/components/media/Figure";
import { PillarHandoff } from "@/components/blocks/PillarHandoff";
import { ProgramList } from "@/components/collections/ProgramList";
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
 * evidence — the Heroes Among Us blood drive is documented across nine
 * photographs in content/photos.js.
 */
export const metadata = {
  title: "Health",
  description:
    "Blood donation, mental health awareness, and reproductive health education for youth — Changia damu, okoa maisha.",
};

const healthFocus = focusAreas.find((area) => area.name === "Health");

export default function HealthPage() {
  const programs = programsByPillar("health");

  return (
    <>
      <Hero
        variant="full"
        bilingual={{ sw: "Changia damu, okoa maisha", en: "Give blood, save a life" }}
        lead="Heroes Among Us — a blood drive with the Tanzania Medical Students' Association, Rotaract and The Voice."
        media={{
          alt: getPhoto("health-donor").alt,
          desktop: {
            src: getPhoto("health-donor").src,
            width: getPhoto("health-donor").width,
            height: getPhoto("health-donor").height,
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

      <Section background="paper-2" rhythm="flush" container="bleed">
        <Figure
          src={getPhoto("door-partner").src}
          alt={getPhoto("door-partner").alt}
          width={getPhoto("door-partner").width}
          height={getPhoto("door-partner").height}
          ratio="16:9"
          radius={0}
          focusPull
          sizes="100vw"
          caption={<p>{getPhoto("door-partner").caption}</p>}
          scrim="bottom"
        />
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

      <PillarHandoff next={{ href: "/leadership", label: "Leadership" }} />
    </>
  );
}

