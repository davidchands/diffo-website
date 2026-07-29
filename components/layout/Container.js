import { cn } from "@/lib/cn";

/**
 * Container — the five max-widths, with responsive gutters.
 * Spec: DESIGN_SYSTEM.md §5.
 *
 * Gutters: 20px mobile / 32px tablet / 48px desktop / 64px wide (§4.1).
 *
 * `text` (680px) is the reading measure. It is NOT a page-level container:
 * it is a column placed *within* the 1200px container and offset off-centre
 * by the grid. A 680 column centred in 1200 is the layout of a blog, not a
 * magazine — Grid enforces that when it is built.
 */
const widths = {
  bleed: "max-w-none",
  wide: "max-w-[1440px]",
  default: "max-w-[1200px]",
  text: "max-w-[680px]",
  narrow: "max-w-[560px]",
};

export function Container({
  size = "default",
  as: Component = "div",
  className,
  children,
  ...props
}) {
  return (
    <Component
      className={cn(
        "mx-auto w-full px-5 md:px-8 lg:px-12 xl:px-16",
        widths[size],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
