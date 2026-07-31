import { Hero } from "@/components/blocks/Hero";
import { Section } from "@/components/layout/Section";
import { Figure } from "@/components/media/Figure";
import { VideoFrame } from "@/components/media/VideoFrame";
import { PillarHandoff } from "@/components/blocks/PillarHandoff";
import { ProgramList } from "@/components/collections/ProgramList";
import { Faq } from "@/components/collections/Faq";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { DisplayLine } from "@/components/primitives/DisplayLine";
import { Prose } from "@/components/primitives/Prose";
import { Reveal } from "@/components/primitives/Reveal";
import { getPhoto, getVideo } from "@/lib/content";
import { programsByPillar } from "@/content/programs";
import { focusAreas, sdgFocus } from "@/content/organization";

/**
 * /education — the second pillar page.
 * Spec: SITEMAP.md §4.
 *
 * "Kitabu na Mimi" is DIFFO's own real campaign line (usable as-is, unlike
 * Leadership's still-missing Swahili, CREATIVE_DIRECTION.md §4.6,
 * HOMEPAGE.md §9 item 3) and the one program in this pillar with direct
 * photographic evidence: the Bethsaida Orphans' Girls Secondary School
 * delivery. It carries the hero, rather than being illustrated twice.
 */
export const metadata = {
  title: "Education",
  description:
    "Kitabu na Mimi: promoting quality education by getting real textbooks into students' hands.",
};

const educationFocus = focusAreas.find((area) => area.name === "Education");
const assembly = getVideo("kitabu-na-mimi-assembly");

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

      {/* The delivery day itself, in motion, not just the group photo above.
          Real footage from the same event the hero photograph documents. */}
      <Section background="paper-2" rhythm="standard" container="narrow">
        <Reveal>
          <VideoFrame
            src={assembly.src}
            poster={assembly.poster}
            posterAlt={assembly.alt}
            posterWidth={assembly.posterWidth}
            posterHeight={assembly.posterHeight}
            caption={assembly.caption}
          />
        </Reveal>
      </Section>

      {/* A second, different kind of learning: not every education program is
          a textbook delivery. Adds real breadth to the pillar rather than
          repeating the Kitabu na Mimi story a third time on one page. */}
      <Section background="paper" rhythm="standard">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow className="text-ink/65">Beyond the classroom</Eyebrow>
            </Reveal>
            <Reveal delay={60}>
              <DisplayLine as="h2" size="m" className="mt-4 max-w-[18ch]">
                Learning doesn&rsquo;t always look like school.
              </DisplayLine>
            </Reveal>
            <Reveal delay={120}>
              <Prose className="mt-6 max-w-none text-ink/72">
                A Saturday afternoon of Scrabble is still vocabulary practice,
                still strategy, still a group of young people choosing to
                spend an hour thinking hard together, for fun.
              </Prose>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal delay={80}>
              <Figure
                src={getPhoto("scrabble").src}
                alt={getPhoto("scrabble").alt}
                width={getPhoto("scrabble").width}
                height={getPhoto("scrabble").height}
                ratio="4:5"
                focusPull
                sizes="(min-width: 1024px) 50vw, 100vw"
                caption={<p>{getPhoto("scrabble").caption}</p>}
                scrim="bottom"
              />
            </Reveal>
          </div>
        </div>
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

      {/* FAQ, honest answers only, nothing invented. */}
      <Section background="paper" rhythm="standard">
        <Reveal>
          <Eyebrow className="text-ink/65">Questions</Eyebrow>
        </Reveal>
        <Faq
          items={[
            {
              q: "Which schools does Kitabu na Mimi work with?",
              a: "Bethsaida Orphans' Girls Secondary School is the delivery documented on this page. The program is ongoing, and future schools are decided case by case.",
            },
            {
              q: "Can I recommend a school?",
              a: "Yes. Send us the details through the Join form and mention it under “why do you want to join.”",
            },
            {
              q: "Do you accept donated books directly?",
              a: "Get in touch first so we can check the subject and level are what a school actually needs. A mismatched donation helps no one.",
            },
          ]}
        />
      </Section>

      <PillarHandoff next={{ href: "/health", label: "Health" }} />
    </>
  );
}
