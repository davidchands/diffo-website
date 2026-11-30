import { Section } from "@/components/layout/Section";
import { Divider } from "@/components/layout/Divider";
import { TextLink } from "@/components/primitives/TextLink";
import { Wordmark } from "@/components/motion/EyeMark";
import { site, footerNav, location } from "@/content/site";

/**
 * Footer — the page must land, not stop.
 * Spec: COMPONENTS.md §3, HOMEPAGE.md §16, SITEMAP.md §1–§2.
 *
 * The DIFFO wordmark set full width is the closing image: at that scale the
 * eye at the end of the word becomes, quite literally, an eye looking back
 * at the reader — the page began with an eye opening (the iris reveal) and
 * ends with one looking back. The "single slow blink" HOMEPAGE.md §16
 * originally floated for this moment is deliberately not built: the spec
 * itself says to cut it if it reads as cute rather than quiet, and errs
 * toward cutting it. Judging that requires actually looking at it move, so
 * the honest choice is not to ship an untested "maybe" — a still wordmark,
 * which is unambiguously correct, rather than a blink no one has seen.
 *
 * `variant="full"` (used here) carries the wordmark, four nav columns and
 * the legal row. `variant="compact"` — wordmark and legal row only, for
 * utility pages — is specified in COMPONENTS.md §3 but has no caller yet
 * (no legal pages are built); the prop exists so adding one later is a
 * one-line change rather than a new component.
 *
 * Built on `Section as="footer"` rather than a hand-rolled ink block, so the
 * same rhythm rules that govern every other section on the page govern this
 * one too — the wrapper's job is not something the footer should reinvent.
 */
export function Footer({ variant = "full" }) {
  return (
    <Section as="footer" background="ink" rhythm="standard">
      {variant === "full" && (
        <>
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4"
          >
            {footerNav.map((group) => (
              <div key={group.heading}>
                {/* /65, not /52: Paper/Ink-52 measures ~3.9:1, which fails
                    AA for text this size (needs 4.5:1) — computed, not
                    assumed. /65 clears it with margin. */}
                <p className="text-eyebrow font-semibold text-paper/65">
                  {group.heading}
                </p>
                <ul className="mt-4 flex flex-col gap-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <TextLink
                        href={link.href}
                        variant="inverse"
                        external={link.external}
                        className="text-body font-normal"
                      >
                        {link.label}
                      </TextLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <Divider className="mt-16 border-paper/12" />
        </>
      )}

      <div className="mt-8 flex flex-col gap-4 text-caption text-paper/65 md:flex-row md:items-center md:justify-between">
        <p>
          {site.fullName} · {location}
        </p>
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>

      {/* REDESIGN: the wordmark, full width, now drawn the way the logo is —
          "DIFF" with a live eye as its final O. At this scale the eye is
          the size of a face, and it follows the reader's pointer and
          blinks: the page opened with an eye opening (the iris reveal) and
          closes with one looking back. Decorative, so aria-hidden. */}
      <div aria-hidden="true" className="mt-16 overflow-hidden select-none md:mt-24">
        <Wordmark
          tone="paper"
          className="text-[24vw] leading-[0.8] tracking-[-0.015em] text-paper"
        />
      </div>
    </Section>
  );
}
