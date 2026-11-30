import Image from "next/image";
import { Hero } from "@/components/blocks/Hero";
import { Section } from "@/components/layout/Section";
import { Figure } from "@/components/media/Figure";
import { VideoFrame } from "@/components/media/VideoFrame";
import { PillarHandoff } from "@/components/blocks/PillarHandoff";
import { ProgramList } from "@/components/collections/ProgramList";
import { Faq } from "@/components/collections/Faq";
import { Gallery } from "@/components/collections/Gallery";
import { LoopClip } from "@/components/media/LoopClip";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { DisplayLine } from "@/components/primitives/DisplayLine";
import { Prose } from "@/components/primitives/Prose";
import { Reveal } from "@/components/primitives/Reveal";
import { getPhoto, getVideo } from "@/lib/content";
import { photos } from "@/content/photos";
import { programsByPillar } from "@/content/programs";
import { focusAreas, sdgFocus } from "@/content/organization";

/**
 * /education — the second pillar page.
 * Spec: SITEMAP.md §4.
 *
 * "Kitabu na Mimi" is DIFFO's own real campaign line (usable as-is, unlike
 * Leadership's still-missing Swahili, CREATIVE_DIRECTION.md §4.6,
 * HOMEPAGE.md §9 item 3).
 *
 * November 2026: a second documented delivery, at Chamakweza, arrived with
 * proper photographs and video, so the page now tells both deliveries
 * (Chamakweza and Bethsaida) side by side, then makes the point DIFFO cares
 * most about: it doesn't drop the books and leave — the game afterwards,
 * on video, is the proof. The homepage Education card stays general and
 * sends people here for these specifics.
 */
export const metadata = {
  title: "Education",
  description:
    "Kitabu na Mimi: getting real textbooks into Tanzanian students' hands, then staying for the games and conversations that make the day stick. Deliveries include 580 books at Chamakweza, with FOCAYO and Feza Schools, and 200 textbooks at Bethsaida.",
};

const educationFocus = focusAreas.find((area) => area.name === "Education");
const assembly = getVideo("kitabu-na-mimi-assembly");
const game = getVideo("chamakweza-game");
const booksPan = getVideo("chamakweza-books");
const heroPhoto = getPhoto("chamakweza-books-and-students");
const bethsaida = getPhoto("edu-textbooks");
const chamakwezaPhotos = photos.filter((p) => p.id.startsWith("chamakweza-"));

export default function EducationPage() {
  const programs = programsByPillar("education");

  return (
    <>
      <Hero
        variant="full"
        bilingual={{ sw: "Kitabu na mimi", en: "A book and me" }}
        lead="Getting the right textbooks into Tanzanian schools, and staying for the day."
        media={{
          alt: heroPhoto.alt,
          desktop: {
            src: heroPhoto.src,
            width: heroPhoto.width,
            height: heroPhoto.height,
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

      {/* Where the books went — both documented deliveries, side by side. */}
      <Section background="paper-2" rhythm="standard">
        <Reveal>
          <Eyebrow className="text-ink/65">Where the books went</Eyebrow>
        </Reveal>
        <Reveal delay={60}>
          <DisplayLine as="h2" size="m" className="mt-4 max-w-[20ch]">
            Two schools. Real books, handed over in person.
          </DisplayLine>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
          <Reveal delay={80}>
            <article className="overflow-hidden rounded-[28px] bg-paper">
              <div className="aspect-[4/3] overflow-hidden">
                <LoopClip
                  src={booksPan.src}
                  poster={booksPan.poster}
                  alt={booksPan.alt}
                  width={4}
                  height={3}
                />
              </div>
              <div className="p-7 md:p-9">
                <p className="text-eyebrow font-semibold tracking-[0.16em] text-ink/55 uppercase">
                  Kitabu na Mimi · 01
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.75rem,2.6vw,2.5rem)] leading-tight tracking-[-0.02em]">
                  Chamakweza
                </h3>
                <p className="mt-4 text-body text-ink/72">
                  <strong className="font-semibold text-ink">580 books</strong>,
                  donated in collaboration with FOCAYO and Feza Schools.
                  Physics, Chemistry, Mathematics, Biology, Computer
                  Science, English and Kiswahili, laid out desk by desk and
                  handed over to the students themselves.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={140}>
            <article className="overflow-hidden rounded-[28px] bg-paper">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={bethsaida.src}
                  alt={bethsaida.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: bethsaida.focalPoint ?? "center" }}
                />
              </div>
              <div className="p-7 md:p-9">
                <p className="text-eyebrow font-semibold tracking-[0.16em] text-ink/55 uppercase">
                  Kitabu na Mimi · 02
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.75rem,2.6vw,2.5rem)] leading-tight tracking-[-0.02em]">
                  Bethsaida Orphans&rsquo; Girls Secondary School
                </h3>
                <p className="mt-4 text-body text-ink/72">
                  Two hundred Physics and Chemistry textbooks, boxed,
                  delivered and celebrated with a school assembly.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </Section>

      {/* The point DIFFO wants made: not a drop-off. The game, on video. */}
      <Section background="ink" rhythm="standard">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="text-paper lg:col-span-5">
            <Reveal>
              <Eyebrow className="text-paper/70">More than a delivery</Eyebrow>
            </Reveal>
            <Reveal delay={60}>
              <DisplayLine as="h2" size="m" className="mt-4 max-w-[16ch]">
                We don&rsquo;t drop the books and leave.
              </DisplayLine>
            </Reveal>
            <Reveal delay={120}>
              <Prose className="mt-6 max-w-none text-paper/78">
                At Chamakweza, once the books were handed over, the day
                turned into a game: volunteers and students on their feet
                in the middle of the yard, the rest of the school crowded
                round to watch. That part matters as much as the books. A
                delivery is something you receive; a day like this is
                something you remember, and the start of a conversation
                about learning rather than the end of one.
              </Prose>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <VideoFrame
                src={game.src}
                poster={game.poster}
                posterAlt={game.alt}
                posterWidth={game.posterWidth}
                posterHeight={game.posterHeight}
                caption={game.caption}
                className="rounded-[24px]"
              />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Chamakweza, in pictures. */}
      <Section background="paper" rhythm="standard">
        <Reveal>
          <Eyebrow className="text-ink/65">Chamakweza, in pictures</Eyebrow>
        </Reveal>
        <Reveal delay={60}>
          <DisplayLine as="h2" size="m" className="mt-4 mb-10 max-w-[20ch]">
            The whole day, not just the handover.
          </DisplayLine>
        </Reveal>
        <Gallery photos={chamakwezaPhotos} />
      </Section>

      {/* Bethsaida, in motion: the assembly from the first delivery. */}
      <Section background="paper-2" rhythm="standard" container="narrow">
        <Reveal>
          <Eyebrow className="text-ink/65">Bethsaida, in motion</Eyebrow>
        </Reveal>
        <Reveal delay={60} className="mt-6">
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
              a: "So far this page documents two deliveries: 580 books at Chamakweza, donated with FOCAYO and Feza Schools, and 200 textbooks at Bethsaida Orphans' Girls Secondary School. The program is ongoing, and future schools are decided case by case.",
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
