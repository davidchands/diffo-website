import { cn } from "@/lib/cn";

/**
 * Eyebrow — section labels, dates, categories.
 * Spec: DESIGN_SYSTEM.md §1.2, §13.
 *
 * 11–12px, +0.12em tracking, uppercase, weight 600.
 *
 * This is the only uppercase text on the site. Everywhere else — including
 * headlines and buttons — is sentence case, so the eyebrow's uppercase reads
 * as a deliberate label rather than as shouting.
 *
 * Rendered as a <p> by default rather than a heading. An eyebrow is a label
 * for the heading beneath it, not a heading in its own right, and marking it
 * up as one would put a meaningless entry in the document outline.
 */
export function Eyebrow({ as: Component = "p", className, children, ...props }) {
  return (
    <Component
      className={cn("text-eyebrow font-semibold uppercase", className)}
      {...props}
    >
      {children}
    </Component>
  );
}
