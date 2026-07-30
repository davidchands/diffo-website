import { Reveal } from "@/components/primitives/Reveal";
import { Prose } from "@/components/primitives/Prose";
import { Divider } from "@/components/layout/Divider";

/**
 * ProgramList — DIFFO's named, real programs, as a plain list.
 * Spec: content/programs.js.
 *
 * Deliberately not a card grid: `DESIGN_SYSTEM.md` §9.4 reserves cards for
 * genuinely list-shaped, tabular content, and a program name plus one
 * sentence of description is closer to an index entry than a photograph-led
 * story — the hairline-separated list Footer already uses for its own nav
 * groups is the right register here too, not a fresh grid of boxes.
 *
 * Introduces the `text-heading` type token (DESIGN_SYSTEM.md §1.2, added
 * once this file needed it) for the program name: Display M is too heavy to
 * repeat four or five times down a page, and Body text has no way to read
 * as a heading at all.
 */
export function ProgramList({ programs }) {
  return (
    <ul>
      {programs.map((program, index) => (
        <li key={program.id}>
          {index > 0 && <Divider />}
          <Reveal as="div" delay={index * 60} className="py-8 first:pt-0 last:pb-0">
            <h3 className="font-sans text-heading font-semibold">{program.name}</h3>
            <Prose className="mt-2 max-w-[60ch] text-ink/72">
              {program.description}
            </Prose>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
