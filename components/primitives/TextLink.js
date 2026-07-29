import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

/**
 * TextLink — label, underline, trailing arrow.
 * Spec: DESIGN_SYSTEM.md §8.1, COMPONENTS.md §9.
 *
 * The dominant call to action on this site. Most sections end with one of
 * these, not a button — reserving solid `Button`s for genuine transactions
 * (a form submit, a payment) is what keeps the site editorial rather than
 * commercial. Almost every section built for the homepage ends in one.
 *
 * The hover motion — underline redraws left→right, arrow nudges 4px right —
 * is deliberately the site's *one* piece of micro-delight (DESIGN_SYSTEM.md
 * §9.3): it should read as precise, not playful, which is why it is the only
 * link style on the site that moves at all.
 */

const variants = {
  /** On Paper: Ink text and underline. */
  default: "text-ink decoration-ink/32",
  /**
   * On a photograph or an Ink section: Blue underline carries the brand,
   * Paper text carries the contrast. Blue text on Ink measures ~2.2:1 and
   * fails AA (DESIGN_SYSTEM.md §3.3) — this is the fix, not a style choice.
   *
   * `focus-visible:outline-paper` was missing until this audit: the global
   * `:focus-visible` rule (globals.css) is an Iris ring, which — for the
   * same 2.2:1 reason as the text above — is hard to perceive against Ink.
   * `MobileMenu` already overrode this correctly; Footer's nav links and
   * every inverse TextLink on the Leadership, Health and Statement sections
   * did not, because the override lived at each call site instead of on the
   * variant itself. Baking it in here means no call site can forget it
   * again — the same fix as one place getting it right doesn't help the
   * other four.
   */
  inverse: "text-paper decoration-iris focus-visible:outline-paper",
};

export function TextLink({
  href,
  variant = "default",
  external = false,
  download = false,
  className,
  children,
  ...props
}) {
  const arrowIcon = external ? ArrowUpRight : ArrowRight;

  const content = (
    <>
      <span
        className={cn(
          "underline decoration-1 underline-offset-4 transition-[text-decoration-color] duration-150 ease-focus",
          "group-hover:decoration-2",
        )}
      >
        {children}
      </span>
      <Icon
        as={arrowIcon}
        size={16}
        className="transition-transform duration-[240ms] ease-focus group-hover:translate-x-1"
      />
    </>
  );

  const classes = cn(
    "group inline-flex items-center gap-1.5 text-body font-medium",
    variants[variant],
    className,
  );

  // External links get the browser's own new-tab affordance plus an
  // explicit announcement — "(opens in a new tab)" is screen-reader-only so
  // sighted users still just see the arrow-up-right glyph, per
  // COMPONENTS.md §9's `external` variant.
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {content}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  if (download) {
    return (
      <a href={href} download className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {content}
    </Link>
  );
}
