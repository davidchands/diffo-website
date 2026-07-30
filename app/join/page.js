import { Hero } from "@/components/blocks/Hero";
import { Section } from "@/components/layout/Section";
import { JoinForm } from "@/components/forms/JoinForm";
import { getPhoto } from "@/lib/content";

/**
 * /join — the destination behind the site's single global CTA.
 *
 * SITEMAP.md originally speced /join as a router to three separate doors
 * (Volunteer, Give, Partner). That router was never built; this form was
 * built instead, at the user's explicit direction, matching the fields
 * they specified. See content/site.js's footerNav comment for the same
 * routing simplification reflected in the footer.
 */
export const metadata = {
  title: "Join",
  description: "Apply to volunteer with DIFFO — motivation, interests, skills and availability.",
};

export default function JoinPage() {
  return (
    <>
      <Hero
        variant="full"
        height="three-quarter"
        eyebrow="Join"
        headline="Give your Saturday."
        lead="Turn up, meet the team, and find out where you fit."
        media={{
          alt: getPhoto("door-volunteer").alt,
          desktop: {
            src: getPhoto("door-volunteer").src,
            width: getPhoto("door-volunteer").width,
            height: getPhoto("door-volunteer").height,
          },
        }}
      />

      <Section background="paper" rhythm="standard">
        <JoinForm />
      </Section>
    </>
  );
}
