import Link from "next/link";
import { cn } from "@/lib/cn";

/**
 * Button — three variants, three sizes, and nothing else.
 * Spec: DESIGN_SYSTEM.md §8.
 *
 * `primary` is reserved for the highest-value action on a screen and there
 * is a maximum of one per screen. Its power is entirely its scarcity — a
 * screen with a blue button, a blue link and a blue icon has no accent at
 * all (DESIGN_SYSTEM.md §3.2).
 *
 * Note what is absent: no shadow, no gradient, no uppercase, no scale or
 * lift on hover. Buttons change colour; they do not move. Movement on a
 * button is a 2014 gesture and it undermines the site's stillness.
 */

const base = cn(
  "inline-flex items-center justify-center gap-2",
  "rounded-full", // Chrome you touch is fully round; content you look at is square (§6)
  "font-medium whitespace-nowrap select-none",
  "transition-colors duration-[150ms] ease-focus",
  "disabled:opacity-32 disabled:pointer-events-none",
);

const variants = {
  /* Hover/active darken the fill by 8% and 14%. Expressed with color-mix so
     the derivation stays legible and no extra tokens have to be kept in sync
     with the base colour. */
  primary: cn(
    "bg-iris text-paper",
    "hover:bg-[color-mix(in_oklab,var(--color-iris)_92%,black)]",
    "active:bg-[color-mix(in_oklab,var(--color-iris)_86%,black)]",
    // An Iris focus ring on an Iris fill would be invisible, so Primary is
    // the one place the global ring colour is overridden (§8.3).
    "focus-visible:outline-ink",
  ),
  secondary: cn(
    // /48, not /32: Ink-32-on-Paper measures 2.14:1, which fails the 3:1
    // WCAG 1.4.11 minimum for a control whose *entire* visible boundary is
    // this border (no fill, nothing else marks its edge). /32 is the token
    // documented in DESIGN_SYSTEM.md §3.1 for "disabled states, placeholder
    // text" — contexts WCAG exempts from contrast requirements — reused
    // here on a fully interactive control, which is exactly how this kind
    // of bug survives review. /48 clears 3:1 with margin (~3.4:1).
    "border border-ink/48 text-ink",
    "hover:border-ink/65 hover:bg-ink/4",
    "active:bg-ink/8",
  ),
  ghost: cn("text-ink", "hover:bg-ink/4", "active:bg-ink/8"),
};

/** Heights and padding from DESIGN_SYSTEM.md §8.2. */
const sizes = {
  lg: "h-[52px] px-8 text-[17px]",
  md: "h-11 px-6 text-[16px]", // 44px — the minimum comfortable touch target
  sm: "h-9 px-[18px] text-[15px]", // 36px — desktop only (see below)
};

/**
 * @param {'primary'|'secondary'|'ghost'} variant
 * @param {'lg'|'md'|'sm'} size - `sm` is desktop-only; on touch it needs an
 *   expanded invisible hit area to reach the 44px minimum.
 * @param {string} [href] - Renders a next/link instead of a button.
 */
export function Button({
  variant = "secondary",
  size = "md",
  href,
  className,
  children,
  ...props
}) {
  const classes = cn(base, variants[variant], sizes[size], className);

  // A button that navigates must be an anchor, and one that acts must be a
  // button. Getting this wrong breaks middle-click, "open in new tab", and
  // the way screen readers announce the control.
  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
