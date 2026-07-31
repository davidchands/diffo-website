import { Reveal } from "@/components/primitives/Reveal";

/**
 * Faq — a hairline-separated list of question/answer pairs.
 *
 * Extracted after the same static `<dl>` markup was hand-copied onto
 * /leadership, /education, /health and /events. A plain, static list rather
 * than an interactive expand/collapse widget: every answer here is one to
 * two sentences (DESIGN_SYSTEM.md §9.4's card-vs-list logic applies equally
 * to accordions — collapsing content this short would cost a click for no
 * real benefit, and would hide content from anyone scanning the page or
 * using Cmd/Ctrl-F).
 */
export function Faq({ items }) {
  return (
    <dl className="mt-8 flex max-w-[680px] flex-col divide-y divide-ink/12">
      {items.map(({ q, a }, index) => (
        <Reveal
          as="div"
          key={q}
          delay={index * 60}
          className="py-6 first:pt-0 last:pb-0"
        >
          <dt className="font-sans text-heading font-semibold text-ink">{q}</dt>
          <dd className="mt-2 max-w-[60ch] text-body text-ink/72">{a}</dd>
        </Reveal>
      ))}
    </dl>
  );
}
