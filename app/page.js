import { HomeHero } from "@/components/home/HomeHero";
import { StackedPillars } from "@/components/home/StackedPillars";
import { VideoMorph } from "@/components/home/VideoMorph";
import { ParallaxWall } from "@/components/home/ParallaxWall";
import { GiveSection } from "@/components/home/GiveSection";
import { RevealMedia } from "@/components/home/RevealMedia";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { VelocityMarquee } from "@/components/motion/VelocityMarquee";
import { RollingNumber } from "@/components/motion/RollingNumber";
import { EyeMark } from "@/components/motion/EyeMark";
import { Reveal } from "@/components/primitives/Reveal";
import { Footer } from "@/components/chrome/Footer";
import { getPhoto, getVideo } from "@/lib/content";
import { wallPhotos } from "@/content/photos";
import {
  heroCopy,
  statementCopy,
  experiencesCopy,
  proofCopy,
  pillarsCopy,
  filmCopy,
  wallCopy,
  giveCopy,
} from "@/content/home";

/**
 * Homepage — redesign.
 *
 * Same argument as before (a young person given a chance makes a choice,
 * and something changes), retold with a bolder, more cinematic motion
 * language:
 *
 *   1. Hero        — iris opens, tagline morphs, photo contracts on scroll
 *   2. Statement   — words light up as they are scrolled through
 *   3. Experiences — aperture-reveal photograph + a velocity marquee
 *   4. Record      — verified figures that roll up like an odometer
 *   5. Pillars     — Leadership / Education / Health as a stacking deck
 *   6. Film        — a pill-shaped video that morphs to full screen
 *   7. The wall    — every photograph, in shearing parallax columns
 *   8. Give        — morphing light, one promise, three expanding doors
 *   9. Footer      — the wordmark, with a live eye looking back
 *
 * Still deliberately absent, for the same reasons as before: an unverified
 * "impact number" and an invented participant quote (HOMEPAGE.md §12, §14).
 * The figures in section 4 are each verified in content/.
 */

function SectionHeading({ eyebrow, heading, emphasis, tone = "ink", className = "" }) {
  return (
    <div className={className}>
      <Reveal as="p" className={`flex items-center gap-3 text-eyebrow font-semibold tracking-[0.16em] uppercase ${tone === "ink" ? "text-ink/60" : "text-paper/70"}`}>
        <span className={`h-px w-10 ${tone === "ink" ? "bg-ink/40" : "bg-paper/50"}`} />
        {eyebrow}
      </Reveal>
      <Reveal as="h2" delay={100} className="mt-6 max-w-[16ch] font-display text-[clamp(2.75rem,6.5vw,6.5rem)] leading-[0.94] tracking-[-0.022em] text-balance">
        {heading} <em className="text-iris">{emphasis}</em>
      </Reveal>
    </div>
  );
}

export default function Home() {
  const pillars = pillarsCopy.pillars.map((p) => {
    const photo = getPhoto(p.photo);
    return {
      ...p,
      media: { src: photo.src, alt: photo.alt, focalPoint: photo.focalPoint },
    };
  });

  const doors = giveCopy.doors.map((d) => {
    const photo = getPhoto(d.photo);
    return { ...d, media: { src: photo.src, alt: photo.alt } };
  });

  const film = getVideo(filmCopy.video);
  const hero = getPhoto("hero-desktop");
  const heroMobile = getPhoto("hero-mobile");
  const room = getPhoto("room-wide");

  return (
    <>
      {/* 1 · Hero */}
      <HomeHero
        words={heroCopy.words}
        eyebrow={heroCopy.eyebrow}
        lead={heroCopy.lead}
        primary={heroCopy.primary}
        secondary={heroCopy.secondary}
        scrollLabel={heroCopy.scrollLabel}
        media={{
          alt: hero.alt,
          desktop: { src: hero.src, width: hero.width, height: hero.height },
          mobile: { src: heroMobile.src, width: heroMobile.width, height: heroMobile.height },
        }}
      />

      {/* 2 · Statement — on Paper, the reader's scroll "speaks" it */}
      <section className="relative bg-paper px-5 py-32 md:px-10 md:py-48 xl:px-16">
        <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Reveal as="p" className="flex items-center gap-3 text-eyebrow font-semibold tracking-[0.16em] uppercase text-ink/60">
              <EyeMark className="h-7 w-7" />
              {statementCopy.eyebrow}
            </Reveal>
          </div>
          <ScrollWords
            as="h2"
            text={statementCopy.text}
            className="font-display text-[clamp(2.1rem,4.6vw,4.75rem)] leading-[1.04] tracking-[-0.015em] lg:col-span-9"
          />
        </div>
      </section>

      {/* 3 · Experiences */}
      <section className="relative overflow-hidden bg-paper pb-24 md:pb-36">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-16 xl:px-16">
          <RevealMedia
            media={{ src: room.src, alt: room.alt }}
            className="lg:col-span-6"
            ratio="4 / 5"
          />
          <div className="lg:col-span-6">
            <Reveal as="h2" className="font-display text-[clamp(2.5rem,5vw,5rem)] leading-[0.98] tracking-[-0.018em] text-balance">
              {experiencesCopy.heading} <em className="text-iris">{experiencesCopy.emphasis}</em>
            </Reveal>
            <Reveal as="p" delay={120} className="mt-8 max-w-[40ch] text-lead text-ink/72">
              {experiencesCopy.body}
            </Reveal>
          </div>
        </div>

        <div className="mt-24 md:mt-36" aria-label={experiencesCopy.marquee.join(", ")}>
          <VelocityMarquee
            items={experiencesCopy.marquee}
            baseVelocity={-2}
            className="py-2"
            itemClassName="font-display text-[clamp(3.5rem,10vw,10rem)] leading-[1.05] tracking-[-0.015em] italic"
            separator="eye"
          />
          <VelocityMarquee
            items={experiencesCopy.marquee}
            baseVelocity={1.5}
            className="py-2 text-ink/15"
            itemClassName="font-display text-[clamp(3.5rem,10vw,10rem)] leading-[1.05] tracking-[-0.015em]"
            separator="dot"
          />
        </div>
      </section>

      {/* 4 · On the record — verified figures only */}
      <section className="border-t border-ink/8 bg-paper px-5 py-20 md:px-10 md:py-28 xl:px-16">
        <div className="mx-auto max-w-[1400px]">
          <Reveal as="h2" className="flex items-center gap-3 text-eyebrow font-semibold tracking-[0.16em] uppercase text-ink/60">
            <span className="h-px w-10 bg-ink/40" />
            {proofCopy.eyebrow}
          </Reveal>
          <dl className="mt-12 grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {proofCopy.items.map((item, i) => (
              <Reveal key={item.label} delay={i * 90} className="border-t border-ink/12 pt-6">
                <dt className="sr-only">{item.label}</dt>
                <dd>
                  <RollingNumber
                    value={item.value}
                    className="block font-display text-[clamp(4rem,7vw,7rem)] leading-none tracking-[-0.015em]"
                  />
                  <p className="mt-5 max-w-[26ch] text-body text-ink/70" aria-hidden="true">
                    {item.label}
                  </p>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* 5 · Pillars — a stacking deck. `id="pillars"` keeps old anchors working. */}
      <section id="pillars" className="relative scroll-mt-24 bg-paper pt-20 md:pt-32">
        <SectionHeading
          eyebrow={pillarsCopy.eyebrow}
          heading={pillarsCopy.heading}
          emphasis={pillarsCopy.emphasis}
          className="mx-auto max-w-[1400px] px-5 pb-6 md:px-10 xl:px-16"
        />
        <StackedPillars pillars={pillars} />
      </section>

      {/* 6 · Film — pill → full screen */}
      <VideoMorph video={film} left={filmCopy.left} right={filmCopy.right} caption={film.caption} />

      {/* 7 · The wall */}
      <section className="bg-paper pt-28 pb-10 md:pt-40">
        <SectionHeading
          eyebrow={wallCopy.eyebrow}
          heading={wallCopy.heading}
          emphasis={wallCopy.emphasis}
          className="mx-auto mb-16 max-w-[1400px] px-5 md:mb-24 md:px-10 xl:px-16"
        />
        <ParallaxWall photos={wallPhotos} />
      </section>

      {/* 8 · Give */}
      <GiveSection
        eyebrow={giveCopy.eyebrow}
        headline={giveCopy.heading}
        emphasis={giveCopy.emphasis}
        body={giveCopy.body}
        primary={giveCopy.primary}
        doors={doors}
      />

      {/* 9 · Footer — the eye looks back */}
      <Footer />
    </>
  );
}
