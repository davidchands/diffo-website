import { Hero } from "@/components/blocks/Hero";
import { Section } from "@/components/layout/Section";
import { VideoFrame } from "@/components/media/VideoFrame";
import { JoinForm } from "@/components/forms/JoinForm";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { DisplayLine } from "@/components/primitives/DisplayLine";
import { Prose } from "@/components/primitives/Prose";
import { Reveal } from "@/components/primitives/Reveal";
import { getVideo } from "@/lib/content";

/**
 * /join — the destination behind the site's single global CTA.
 *
 * SITEMAP.md originally speced /join as a router to three separate doors
 * (Volunteer, Give, Partner). That router was never built; this form was
 * built instead, at the user's direction, matching the fields they
 * specified. See content/site.js's footerNav comment for the same routing
 * simplification reflected in the footer.
 *
 * FIX (repeated-image audit): this page's hero used to show door-volunteer,
 * the same photograph the homepage's own "Volunteer" door already uses, and
 * the same one /leadership's supporting section used until that was fixed
 * too, three placements for one photo. Rather than hunt for a fourth static
 * substitute, the hero drops the photo entirely (variant="plain", matching
 * DESIGN_SYSTEM.md's own use of that variant to signal a register change)
 * and the football match video (real footage, not a photo) takes the
 * visual role instead, immediately below it. It also happens to be a
 * better match for "give your Saturday" than a posed photo: it's what
 * actually giving one looks like.
 */
export const metadata = {
  title: "Join",
  description:
    "Apply to volunteer with DIFFO: motivation, interests, skills and availability.",
};

const football = getVideo("football-match-video");

export default function JoinPage() {
  return (
    <>
      <Hero
        variant="plain"
        eyebrow="Join"
        headline="Give your Saturday."
        lead="Turn up, meet the team, and find out where you fit."
      />

      <Section background="paper" rhythm="compact" container="narrow">
        <Reveal>
          <VideoFrame
            src={football.src}
            poster={football.poster}
            posterAlt={football.alt}
            posterWidth={football.posterWidth}
            posterHeight={football.posterHeight}
            caption={football.caption}
          />
        </Reveal>
      </Section>

      {/* What happens after you apply, plainly stated. A form this long
          deserves to set expectations before asking anyone to fill it in. */}
      <Section background="paper-2" rhythm="compact">
        <Reveal>
          <Eyebrow className="text-ink/65">Before you start</Eyebrow>
        </Reveal>
        <div className="mt-6 grid gap-8 md:grid-cols-3">
          <Reveal delay={40}>
            <h3 className="font-sans text-heading font-semibold text-ink">
              It takes about five minutes
            </h3>
            <Prose className="mt-2 max-w-none text-ink/72">
              Contact details, why you want in, and a bit about your skills.
              Nothing needs to be polished.
            </Prose>
          </Reveal>
          <Reveal delay={80}>
            <h3 className="font-sans text-heading font-semibold text-ink">
              We reply on WhatsApp
            </h3>
            <Prose className="mt-2 max-w-none text-ink/72">
              That&rsquo;s the number you give us below, not email, so check
              the number twice before you send it.
            </Prose>
          </Reveal>
          <Reveal delay={120}>
            <h3 className="font-sans text-heading font-semibold text-ink">
              No experience required
            </h3>
            <Prose className="mt-2 max-w-none text-ink/72">
              Some of our best volunteers started with nothing but the
              Saturday free. The programs teach the rest.
            </Prose>
          </Reveal>
        </div>
      </Section>

      <Section background="paper" rhythm="standard">
        <JoinForm />
      </Section>
    </>
  );
}
