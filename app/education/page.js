import { Hero } from "@/components/blocks/Hero";
import { Section } from "@/components/layout/Section";
import { PillarHandoff } from "@/components/blocks/PillarHandoff";
import { ProgramList } from "@/components/collections/ProgramList";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { DisplayLine } from "@/components/primitives/DisplayLine";
import { Prose } from "@/components/primitives/Prose";
import { Reveal } from "@/components/primitives/Reveal";
import { getPhoto } from "@/lib/content";
import { programsByPillar } from "@/content/programs";
import { focusAreas, sdgFocus } from "@/content/organization";

/**
 * /education — the second pillar page.
 * Spec: SITEMAP.md §4.
 *
 * "Kitabu na Mimi" is DIFFO's own real campaign line (usable as-is, unlike
 * Leadership's still-missing Swahili — CREATIVE_DIRECTION.md §4.6,
 * HOMEPAGE.md §9 item 3) and the one program in this pillar with direct
 * photographic evidence: the Bethsaida Orphans' Girls Secondary School
 * delivery. It carries the hero, rather than being illustrated twice.
 */
export const metadata = {
  title: "Education",
  description:
    "Kitabu na Mimi — promoting quality education by getting real textbooks into students' hands.",
};

const educationFocus = focusAreas.find((area) => area.name === "Education");

export default function EducationPage() {
  const programs = programsByPillar("education");

  return (
    <>
      <Hero
        variant="full"
        bilingual={{ sw: "Kitabu na mimi", en: "A book and me" }}
        lead="Physics and Chemistry textbooks, delivered to Bethsaida Orphans' Girls Secondary School."
        media={{
          alt: getPhoto("edu-textbooks").alt,
          desktop: {
            src: getPhoto("edu-textbooks").src,
            width: getPhoto("edu-textbooks").width,
            height: getPhoto("edu-textbooks").height,
            focalPoint: getPhoto("edu-textbooks").focalPoint,
          },
        }}
      />

      <Section background="paper" rhythm="standard">
        <Reveal>
          <Eyebrow className="text-ink/65">What we believe</Eyebrow>
        </Reveal>
        <Reveal delay={60}>
          <DisplayLine as="h2" size="m" className="mt-4 max-w-[24ch]">
            {educationFocus.description}
          </DisplayLine>
        </Reveal>
        <Reveal delay={120}>
          <Prose className="mt-6 max-w-[60ch] text-ink/72">{sdgFocus}</Prose>
        </Reveal>
      </Section>

      <Section background="paper-2" rhythm="standard">
        <Reveal>
          <Eyebrow className="text-ink/65">Programs</Eyebrow>
        </Reveal>
        <Reveal delay={60}>
          <DisplayLine as="h2" size="m" className="mt-4 max-w-[20ch]">
            One delivery. Then the next one.
          </DisplayLine>
        </Reveal>
        <div className="mt-10">
          <ProgramList programs={programs} />
        </div>
      </Section>

      <PillarHandoff next={{ href: "/health", label: "Health" }} />
    </>
  );
}
