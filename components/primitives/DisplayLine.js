import { Fragment } from "react";
import { cn } from "@/lib/cn";

/**
 * DisplayLine — headlines at Display XL / L / M.
 * Spec: DESIGN_SYSTEM.md §1.2–§1.3, COMPONENTS.md §13.
 *
 * The reason this exists rather than a bare <h1 className="text-display-xl">
 * is line breaking. Display headlines must wrap to two or three lines at
 * 12–22 characters — a display headline sitting on one long line is the
 * clearest tell of an amateur layout — and browsers cannot be trusted to
 * break them in the right place.
 *
 * So `children` may be an array of strings, each of which becomes its own
 * line. There are fewer than forty display lines on the whole site, which
 * makes art-directing every one of them affordable, and it is exactly the
 * detail that separates premium from competent.
 *
 * Always Bodoni Moda, always weight 400. Never bold a Didone — its stroke
 * contrast already does the work, and a bold Bodoni reads as a cheap wedding
 * invitation (§1.2).
 *
 * @param {'xl'|'l'|'m'} size
 * @param {string|string[]} children - An array renders one line per item.
 */
const sizes = {
  xl: "text-display-xl",
  l: "text-display-l",
  m: "text-display-m",
};

export function DisplayLine({
  as: Component = "h2",
  size = "l",
  className,
  children,
  ...props
}) {
  const lines = Array.isArray(children) ? children : [children];

  return (
    <Component
      className={cn("font-display font-normal text-balance", sizes[size], className)}
      {...props}
    >
      {lines.map((line, index) => (
        <Fragment key={index}>
          {/* <br> rather than a block element per line, so the heading stays
              one continuous string for assistive technology and for
              text selection. A screen reader announces "Chances. Choices.
              Changes." as one heading, which is what it is. */}
          {index > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </Component>
  );
}
