import { Hero } from "@/components/blocks/Hero";
import { ActOpener } from "@/components/blocks/ActOpener";
import { EmptyState } from "@/components/blocks/EmptyState";
import { ChoicePanel } from "@/components/blocks/ChoicePanel";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Figure } from "@/components/media/Figure";
import { FullBleedFigure } from "@/components/media/FullBleedFigure";
import { MediaPair } from "@/components/media/MediaPair";
import { Gallery } from "@/components/collections/Gallery";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { DisplayLine } from "@/components/primitives/DisplayLine";
import { BilingualPair } from "@/components/primitives/BilingualPair";
import { Prose } from "@/components/primitives/Prose";
import { TextLink } from "@/components/primitives/TextLink";
import { Footer } from "@/components/chrome/Footer";
import { ProgressRail } from "@/components/chrome/ProgressRail";
import { getPhoto } from "@/lib/content";
import { wallPhotos } from "@/content/photos";
import { site } from "@/content/site";

/**
 * Homepage.
 * Spec: HOMEPAGE.md (all 16 sections), SITEMAP.md §1, CREATIVE_DIRECTION.md.
 *
 * The page argues, in three acts, that a young person given a chance makes a
 * choice, and something changes. Fourteen of the sixteen sections in
 * HOMEPAGE.md are built below. **Sections 12 (The Number) and 14 (The
 * Voice) are deliberately not rendered** — both are explicitly documented as
 * blocked on real content that cannot be substituted:
 *
 *   · Section 12 needs a verified, real figure. HOMEPAGE.md §12: "This
 *     section cannot be built without a verified figure. A fabricated
 *     statistic on an NGO site is a genuine legal and reputational
 *     liability, and this section must not launch with a placeholder."
 *   · Section 14 needs a real quote from a real participant, with consent.
 *     HOMEPAGE.md §14: "It cannot be written for them."
 *
 * Both are one-file additions when the content exists (`content/impact.js`
 * for the number, a quote field on the relevant photo record for the
 * voice) — see the comments at each omitted position below for exactly
 * where they resume.
 *
 * COPY STATUS: English lines throughout are marked either as DIFFO's own
 * real material (campaign lines, the Instagram handle, the tagline) or as
 * indicative placeholder copy pending DIFFO's review — HOMEPAGE.md §1 is
 * explicit that indicative English "is not to be shipped" as final. Nothing
 * here invents a name, a quote, or a statistic attributed to a real person.
 */
export default function Home() {
  return (
    <>
      {/* Homepage-only chrome: tracks scroll against the `data-act-boundary`
          markers each ActOpener sets on itself (see ProgressRail.js). */}
      <ProgressRail />

      {/* ==================================================================
          1 · The Iris → Hero
          ================================================================== */}
      <Hero
        variant="iris"
        headline={["Chances.", "Choices.", "Changes."]}
        // CORRECTED: was hardcoded as "Different Focus Tanzania" — the
        // Instagram-bio-derived name this whole project used until DIFFO
        // ORG PROFILE.docx supplied the organisation's actual name. Read
        // from content/site.js now so this can't drift out of sync again.
        lead={`${site.fullName}. Youth-led, Dar es Salaam.`}
        // Measured against this exact photograph: a flat 35% tint left the
        // lead line at 1.88:1 contrast in its brightest areas — a clear AA
        // failure. This bottom gradient was tuned against the real pixels
        // (see the comment on `scrims.bottom` in Hero.js) rather than judged
        // by eye, and clears both the headline (3.29:1) and the lead
        // (6.44:1) against the required 3:1 / 4.5:1 minimums.
        scrim="bottom"
        scrollCue
        media={{
          alt: "Young people painting at wooden easels on a beach at dusk in Dar es Salaam, the Indian Ocean and cargo ships behind them.",
          desktop: {
            src: getPhoto("hero-desktop").src,
            width: getPhoto("hero-desktop").width,
            height: getPhoto("hero-desktop").height,
          },
          mobile: {
            src: getPhoto("hero-mobile").src,
            width: getPhoto("hero-mobile").width,
            height: getPhoto("hero-mobile").height,
          },
        }}
      />

      {/* ===================================================================
          2 · The Statement
          Ink section. HOMEPAGE.md §2: "columns 2–7 — deliberately
          off-centre." Composed with an explicit grid here rather than via a
          dedicated Grid component (not built — see COMPONENTS.md scope
          note in ARCHITECTURE.md §11): this is the only place on the
          homepage that needs an asymmetric text column inside a wider
          container, so it is expressed directly rather than built as
          reusable infrastructure for a single call site.

          FIX (typography audit): the original copy here was one full
          sentence — "We are young Tanzanians. We put chances in front of
          other young Tanzanians, and then we get out of the way." — set
          whole at Display M. DESIGN_SYSTEM.md's own hard rule for Display
          type is "12–22 characters per line... a display headline sitting
          on one long line is the clearest tell of an amateur layout." That
          sentence, run long with no art-directed break, was exactly that —
          a serif paragraph rather than a headline, on the second section a
          visitor sees. Split here: a true short headline carries the
          weight, the fuller sentence moves to Lead-weight prose beneath it.

          FIX (responsiveness audit): the asymmetric column previously only
          applied at `lg:` — below that, the text ran the full container
          width with no measure constraint at all, on exactly the class of
          device ("mobile is the primary canvas") this project claims to
          design for first. `max-w-[22ch]` on the headline and `max-w-[42ch]`
          on the prose now hold at every breakpoint, not only desktop. */}
      <Section background="ink" rhythm="standard">
        <div className="grid lg:grid-cols-12">
          <div className="lg:col-span-6 lg:col-start-2">
            <DisplayLine as="h2" size="m">
              We don&rsquo;t take the center stage.
            </DisplayLine>
            {/* PLACEHOLDER COPY — indicative, per HOMEPAGE.md §2, pending
                DIFFO's own review of the voice. */}
            <Prose className="mt-6 max-w-[42ch] text-lead text-paper/72">
              We are young Tanzanians. We put chances in front of other young
              Tanzanians. Leadership, health and education, not as
              departments, but as things that actually happen on a daily basis.
            </Prose>
            {/* An in-page anchor to Section 7 rather than an external route:
                "what we do" is literally the next three sections of this
                same page. */}
            <TextLink href="#pillars" variant="inverse" className="mt-8">
              What we do
            </TextLink>
          </div>
        </div>
      </Section>

      {/* ===================================================================
          3 · Act opener — Chances
          =================================================================== */}
      <ActOpener word="Chances." eyebrow="Act one" actNumber={1} background="paper" />

      {/* ===================================================================
          4 · The Face
          Full-bleed, zero padding, butts hard against its neighbours. No
          fabricated name or quote — HOMEPAGE.md §9 item 6 lists both as
          blocked ("the page's first face cannot be anonymous"), which means
          the fix is to get her name and words, not invent a substitute. The
          caption below states only what is actually known.

          FIX (spacing audit): previously `80dvh`/`90dvh` for no documented
          reason, while Leadership (Section 7) — the page's other full-bleed,
          single-photograph, single-person moment — used a clean `100dvh`.
          Two sections that read as siblings now match instead of looking
          like an unexplained accident of two different scales.
          =================================================================== */}
      <Section
        background="none"
        rhythm="flush"
        container="bleed"
        className="min-h-[100dvh] overflow-hidden text-paper"
      >
        <FullBleedFigure
          src={getPhoto("face-canvas").src}
          alt={getPhoto("face-canvas").alt}
          scrim="bottom"
          focusPull
          sizes="100vw"
          caption={<p>{getPhoto("face-canvas").caption}</p>}
        />
      </Section>

      {/* ===================================================================
          5 · The Room
          Single-side bleed — "used here and nowhere else" — composed
          directly rather than through MediaPair, which stays a clean,
          reusable contained-media component for the pillars (see the note
          in MediaPair.js on why `bleed` is not a prop there).
          =================================================================== */}
      <Section background="paper" rhythm="standard" container="bleed">
        <div className="grid gap-8 px-5 md:px-8 lg:grid-cols-12 lg:gap-16 lg:pr-12 lg:pl-0 xl:pr-16">
          <div className="lg:col-span-7">
            <Figure
              src={getPhoto("room-wide").src}
              alt={getPhoto("room-wide").alt}
              width={getPhoto("room-wide").width}
              height={getPhoto("room-wide").height}
              ratio="4:5"
              radius={0}
              focusPull
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="lg:aspect-[4/3]"
            />
          </div>
          <div className="lg:col-span-5 lg:self-center">
            {/* This line is HOMEPAGE.md's own stated insight (§5), not
                indicative filler — the single clearest finding from DIFFO's
                photographs, restated as the section's heading. */}
            <DisplayLine as="h2" size="m">
              DIFFO doesn&rsquo;t run programmes. It runs experiences.
            </DisplayLine>
            <Prose className="mt-6 max-w-none text-ink/72">
              A paint night on the beach. A blood drive in a tent. A
              tournament under floodlights. A game of Scrabble on a Saturday.
            </Prose>
            {/* /65, not /52: Ink-52-on-Paper measures 3.93:1, which fails AA
                for caption-sized text (needs 4.5:1) — computed, not
                assumed. /65 clears it with margin. */}
            <p className="mt-4 text-caption text-ink/65">
              Paint nights · Blood drives · Tournaments · Board games ... and more.
            </p>
          </div>
        </div>
      </Section>

      {/* ===================================================================
          6 · Act opener — Choices
          Set on Ink, not Paper — the one deliberate variation among the
          three, per HOMEPAGE.md §6.
          =================================================================== */}
      <ActOpener word="Choices." eyebrow="Act two" actNumber={2} background="ink" />

      {/* ===================================================================
          7 · Leadership — full-bleed, centred, 35% scrim
          `id="pillars"` is the Statement's in-page anchor target.
          =================================================================== */}
      <Section
        as="section"
        background="none"
        rhythm="flush"
        container="bleed"
        className="flex min-h-[100dvh] items-center overflow-hidden text-paper"
      >
        {/* `scroll-mt` here (not on <main>, which only affects jumps to
            #main-content itself) is what stops the anchor jump from landing
            this section flush underneath the fixed nav bar. */}
        <div
          id="pillars"
          className="absolute top-0 h-px w-px scroll-mt-16 lg:scroll-mt-[72px]"
          aria-hidden="true"
        />
        <FullBleedFigure
          src={getPhoto("leadership-handshake").src}
          alt={getPhoto("leadership-handshake").alt}
          scrim="full"
          focusPull
          sizes="100vw"
        />
        <Container className="relative z-10 text-center">
          <Eyebrow className="text-paper/72">Leadership</Eyebrow>
          {/*
            HOMEPAGE.md §7 calls for a Swahili line here, marked
            "[Swahili needed]" — Education and Health already have DIFFO's
            own real campaign lines, but Leadership does not, and it is a
            genuine open blocker (HOMEPAGE.md §9, item 3), not something to
            invent on DIFFO's behalf. English only, for now.
          */}
          <DisplayLine as="h2" size="l" className="mx-auto mt-4 max-w-[16ch]">
            Lead now.
          </DisplayLine>
          <Prose className="mx-auto mt-6 max-w-[46ch] text-paper/85">
            Mentors and students, working through exercises together in Dar
            es Salaam schools.
          </Prose>
          <div className="mt-8 flex justify-center">
            <TextLink href="/leadership" variant="inverse">
              Leadership
            </TextLink>
          </div>
        </Container>
      </Section>

      {/* ===================================================================
          8 · Education — contained, text-left, photo-right, Paper
          =================================================================== */}
      <Section background="paper" rhythm="standard">
        <MediaPair
          media={{
            src: getPhoto("edu-textbooks").src,
            alt: getPhoto("edu-textbooks").alt,
            width: getPhoto("edu-textbooks").width,
            height: getPhoto("edu-textbooks").height,
            focalPoint: getPhoto("edu-textbooks").focalPoint,
          }}
          mediaSide="right"
        >
          <BilingualPair
            as="h2"
            size="l"
            sw="Kitabu na mimi"
            en="A book and me"
            tone="ink"
          />
          <Prose className="mt-6 max-w-none text-ink/72">
            Two hundred textbooks, delivered to Bethsaida Orphans&rsquo; Girls
            Secondary School.
          </Prose>
          <TextLink href="/education" className="mt-6">
            Education
          </TextLink>
        </MediaPair>
      </Section>

      {/* ===================================================================
          9 · Health — mirrored: photo-left, text-right, Ink
          HOMEPAGE.md §9's own prose describes the same "type left, photo
          right" arrangement as §8 while calling it an inversion of §8's
          arrangement — a small inconsistency in that document. Resolved
          here as the literal mirror (photo-left, text-right), which is what
          "inverting section 8's arrangement" means, and which is also what
          actually satisfies "each has a different composition" — repeating
          §8's exact layout with only the colour swapped would not.
          =================================================================== */}
      <Section background="ink" rhythm="standard">
        <MediaPair
          media={{
            src: getPhoto("health-donor").src,
            alt: getPhoto("health-donor").alt,
            width: getPhoto("health-donor").width,
            height: getPhoto("health-donor").height,
          }}
          mediaSide="left"
        >
          <BilingualPair
            as="h2"
            size="l"
            sw="Changia damu, okoa maisha"
            en="Give blood, save a life"
            tone="paper"
          />
          <Prose className="mt-6 max-w-none text-paper/72">
            A blood drive with TAMSA and Rotaract — sickle-cell screening
            included.
          </Prose>
          <TextLink href="/health" variant="inverse" className="mt-6">
            Health
          </TextLink>
        </MediaPair>
      </Section>

      {/* ===================================================================
          10 · What's next
          No confirmed upcoming events exist yet, so this is the designed
          empty state HOMEPAGE.md §10 specifies for exactly that case — not
          a fallback improvised for lack of content. The action points to
          the volunteer route rather than a WhatsApp link: SITEMAP.md §9
          flags "is there a real WhatsApp group" as an open question, and a
          dead or wrong WhatsApp invite would be worse than no link at all.
          =================================================================== */}
      <Section background="paper" rhythm="compact">
        <Eyebrow>What&rsquo;s next</Eyebrow>
        <div className="mt-6">
          <EmptyState
            message="Nothing scheduled this month."
            actionLabel="Join as a volunteer"
            actionHref="/join"
          />
        </div>
      </Section>

      {/* ===================================================================
          11 · Act opener — Changes
          =================================================================== */}
      <ActOpener word="Changes." eyebrow="Act three" actNumber={3} background="paper" />

      {/* ===================================================================
          12 · The Number — INTENTIONALLY OMITTED.
          HOMEPAGE.md §12: "This section cannot be built without a verified
          figure. A fabricated statistic on an NGO site is a genuine legal
          and reputational liability, and this section must not launch with
          a placeholder." No verified figure exists in content/ yet.
          To resume: add a `Statistic` block (DESIGN_SYSTEM.md §1.2's
          `statistic` type token is already reserved for it) reading from a
          new `content/impact.js`, between the act-three opener above and
          the Wall below.
          =================================================================== */}

      {/* ===================================================================
          13 · The Wall
          Full-bleed, edge to edge, butts hard on both sides. The heading is
          visually hidden — HOMEPAGE.md's own design for this section is
          photographs and a single trailing link, nothing else — but a real
          heading still needs to exist for anyone navigating by landmark or
          heading, which visible-design restraint shouldn't cost them.
          =================================================================== */}
      <Section background="paper" rhythm="standard" container="bleed">
        <h2 className="sr-only">Every photograph, in one place</h2>
        <Gallery photos={wallPhotos} />
      </Section>

      {/* ===================================================================
          14 · The Voice — INTENTIONALLY OMITTED.
          HOMEPAGE.md §14: "requires a real quote from a real participant,
          with consent. It cannot be written for them." The photograph this
          section reserves (public/images/Screenshot_20260729_044644_...)
          is fine to use once the words exist — see its entry in
          content/photos.js — but the quote is the entire reason the section
          exists, and there is no substitute for it that isn't fabrication.
          To resume: add `quote`, `name` and `age` fields to that photo
          record once DIFFO supplies them, with consent, and build a
          `Voice` block reading from it here.
          =================================================================== */}

      {/* ===================================================================
          15 · Three doors
          Equal weight, no pre-selection. Volunteer alone carries the one
          Primary button on the page (DESIGN_SYSTEM.md §8.1) — it is the
          site's highest-ranked conversion (SITEMAP.md §6) — and its own
          photograph is the page's only view of DIFFO's own people, placed
          here on purpose: these are the people who did all of this, they
          are your age, and there is room (HOMEPAGE.md §15).
          =================================================================== */}
      <Section background="paper" rhythm="standard">
        <Eyebrow as="h2" className="mb-10 lg:mb-16">
          Get involved
        </Eyebrow>
        {/* FIX (spacing audit): this was `gap-12 md:gap-8` — the gap
            shrank at the desktop breakpoint, backwards from every other
            multi-column layout on the site (MediaPair, Container, Section
            all escalate mobile→desktop). Now escalates like everything
            else. */}
        <div className="grid gap-8 md:grid-cols-3 md:gap-12">
          <ChoicePanel
            media={{
              src: getPhoto("door-volunteer").src,
              alt: getPhoto("door-volunteer").alt,
              width: getPhoto("door-volunteer").width,
              height: getPhoto("door-volunteer").height,
            }}
            verb="Give your Saturday."
            body="Turn up, meet the team, and find out where you fit."
            action={{ label: "Volunteer", href: "/join" }}
            buttonVariant="primary"
          />
          {/* FIX (repeated-image audit): this used to reuse the exact same
              crop of edu-textbooks as the Education section above, two
              screens up the same page. `edu-textbook-boxes-detail` is a
              genuinely different crop of the same delivery (the boxes
              themselves, hand-cropped from the same source frame), not a
              swap to an unrelated photo — the copy here is specifically
              about funding these textbooks, so the photo still needs to be
              them. */}
          <ChoicePanel
            media={{
              src: getPhoto("edu-textbook-boxes-detail").src,
              alt: getPhoto("edu-textbook-boxes-detail").alt,
              width: getPhoto("edu-textbook-boxes-detail").width,
              height: getPhoto("edu-textbook-boxes-detail").height,
            }}
            verb="Fund a specific thing."
            body="Two hundred textbooks funded one delivery. The next one needs the same again."
            action={{ label: "Give", href: "/join" }}
          />
          <ChoicePanel
            media={{
              src: getPhoto("door-partner").src,
              alt: getPhoto("door-partner").alt,
              width: getPhoto("door-partner").width,
              height: getPhoto("door-partner").height,
            }}
            verb="Bring your institution."
            body="TAMSA, Rotaract and The Voice already work alongside us."
            action={{ label: "Partner", href: "/join" }}
          />
        </div>
      </Section>

      {/* ===================================================================
          16 · Footer — the eye closes
          =================================================================== */}
      <Footer />
    </>
  );
}
