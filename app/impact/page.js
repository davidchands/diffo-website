import { Hero } from "@/components/blocks/Hero";
import { Section } from "@/components/layout/Section";
import { Divider } from "@/components/layout/Divider";
import { PillarHandoff } from "@/components/blocks/PillarHandoff";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { DisplayLine } from "@/components/primitives/DisplayLine";
import { Prose } from "@/components/primitives/Prose";
import { Reveal } from "@/components/primitives/Reveal";
import { site } from "@/content/site";
import {
  vision,
  mission,
  achievement,
  focusAreas,
  sdgFocus,
  leadershipTeam,
} from "@/content/organization";

/**
 * /impact — DESIGN_SYSTEM.md's "Tech Specs" tier: dense, plain, almost ugly
 * by design, because at the verification stage glamour reads as evasion.
 * This is deliberately the plainest page on the site — no full-bleed
 * photography, minimal motion, near-black on off-white, hairline rules
 * doing the work shadows or boxes would do elsewhere.
 *
 * Explicitly does NOT contain a headline statistic. HOMEPAGE.md §12 (The
 * Number) is intentionally unbuilt for the same reason: no verified count
 * exists in DIFFO ORG PROFILE.docx or anywhere else supplied for this
 * project, and "a fabricated statistic on an NGO site is a genuine legal
 * and reputational liability" (HOMEPAGE.md §12). What the document *does*
 * verify — founding date, registration status, and one named award — is
 * stated plainly below instead of papered over with an invented number.
 */
export const metadata = {
  title: "Impact",
  description:
    "What's verified, what it's counted from, and what isn't claimed yet.",
};

const facts = [
  { label: "Founded", value: site.founded },
  { label: "Status", value: site.orgStatus },
  { label: "Level", value: site.orgLevel },
  { label: "Country", value: site.country },
  {
    label: "Recognition",
    value: `${achievement.title}, ${achievement.award} (${achievement.year})`,
  },
];

export default function ImpactPage() {
  return (
    <>
      <Hero
        variant="plain"
        eyebrow="Impact"
        headline={["Everything,", "with the method."]}
        lead="What we count, how we count it, and what we don't claim yet."
      />

      {/* The facts table — plain, tabular, no shadow, no full-bleed image.
          The restraint itself is the credibility signal (DESIGN_SYSTEM.md
          §4, "Tech Specs" register). */}
      <Section background="paper" rhythm="compact">
        <Reveal>
          <Eyebrow className="text-ink/65">Verified</Eyebrow>
        </Reveal>
        <dl className="mt-6 max-w-[640px]">
          {facts.map((fact, index) => (
            <div key={fact.label}>
              {index > 0 && <Divider />}
              <Reveal
                as="div"
                delay={index * 40}
                className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <dt className="text-body text-ink/65">{fact.label}</dt>
                <dd className="text-body font-medium text-ink sm:text-right">
                  {fact.value}
                </dd>
              </Reveal>
            </div>
          ))}
        </dl>
      </Section>

      {/* Vision — quoted, not paraphrased. */}
      <Section background="paper-2" rhythm="standard">
        <Reveal>
          <Eyebrow className="text-ink/65">Vision</Eyebrow>
        </Reveal>
        <Reveal delay={60}>
          <DisplayLine as="h2" size="m" className="mt-4 max-w-[28ch]">
            &ldquo;{vision}&rdquo;
          </DisplayLine>
        </Reveal>
      </Section>

      {/* Mission — all five points, verbatim, numbered rather than
          illustrated: this page's register is evidence, not persuasion. */}
      <Section background="paper" rhythm="standard">
        <Reveal>
          <Eyebrow className="text-ink/65">Mission</Eyebrow>
        </Reveal>
        <ol className="mt-8 flex max-w-[680px] flex-col gap-6">
          {mission.map((point, index) => (
            <Reveal as="li" key={point} delay={index * 40} className="flex gap-4">
              {/* font-sans, not font-display: text-heading is 22–28px, and
                  DESIGN_SYSTEM.md §1.1's hard rule is that Bodoni Moda never
                  appears below 32px — its hairline serifs collapse at low-DPI
                  sizes. Inter carries everything below that line, no
                  exceptions for a numbered index. */}
              <span className="text-heading font-sans text-ink/32 tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <Prose className="max-w-none text-ink/72">{point}</Prose>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Focus areas + SDG alignment — the document's own framing, not a
          persuasive rewrite of it. */}
      <Section background="paper-2" rhythm="standard">
        <Reveal>
          <Eyebrow className="text-ink/65">Focus areas</Eyebrow>
        </Reveal>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {focusAreas.map((area, index) => (
            <Reveal as="div" key={area.name} delay={index * 60}>
              <h3 className="font-sans text-heading font-semibold text-ink">
                {area.name}
              </h3>
              <Prose className="mt-2 max-w-none text-ink/72">
                {area.description}
              </Prose>
            </Reveal>
          ))}
        </div>
        <Reveal delay={220}>
          <p className="mt-10 max-w-[680px] text-caption text-ink/65">
            {sdgFocus}
          </p>
        </Reveal>
      </Section>

      {/* Who leads it, by name. The one piece of verified content from the
          org profile with no other placement on the site: not the
          Leadership pillar page, which is about the program, not the org
          chart. Stated plainly, like everything else on this page. */}
      <Section background="paper" rhythm="standard">
        <Reveal>
          <Eyebrow className="text-ink/65">Who leads it</Eyebrow>
        </Reveal>
        <div className="mt-8 grid gap-8 sm:grid-cols-3 max-w-[640px]">
          {leadershipTeam.map((person, index) => (
            <Reveal as="div" key={person.name} delay={index * 60}>
              <p className="font-sans text-heading font-semibold text-ink">
                {person.name}
              </p>
              <p className="mt-1 text-body text-ink/65">{person.role}</p>
              {person.qualification && (
                <p className="mt-1 text-caption text-ink/65">
                  {person.qualification}
                </p>
              )}
            </Reveal>
          ))}
        </div>
      </Section>

      <PillarHandoff next={{ href: "/leadership", label: "Leadership" }} />
    </>
  );
}
