import { cn } from "@/lib/cn";

/** The only permitted icon sizes (DESIGN_SYSTEM.md §10.1). */
const SIZES = [16, 20, 24, 32];

/**
 * Icon — a thin wrapper around a lucide icon whose entire purpose is
 * enforcing the rules, rather than adding capability.
 *
 * 1.5px stroke · never filled · always currentColor · sizes 16/20/24/32 only
 * · never inside a circle or badge.
 *
 * That last rule matters more than it looks: icons-in-circles is the visual
 * signature of the template NGO site this project is refusing, and the three
 * pillars get no icons at all — Leadership is not a lightbulb. Constraining
 * the primitive is what stops those decisions eroding at 2am under deadline
 * (DESIGN_SYSTEM.md §10.2).
 *
 * Icons are decorative by default. Every icon here sits beside a visible
 * label or inside an IconButton that carries its own accessible name, so
 * exposing it to assistive technology would only produce a duplicate
 * announcement.
 *
 * @param {React.ElementType} as - A lucide-react icon component.
 */
export function Icon({ as: Glyph, size = 24, className, ...props }) {
  if (process.env.NODE_ENV !== "production" && !SIZES.includes(size)) {
    console.warn(
      `[Icon] size ${size} is off-scale. Permitted: ${SIZES.join(", ")} (DESIGN_SYSTEM.md §10.1).`,
    );
  }

  return (
    <Glyph
      size={size}
      strokeWidth={1.5}
      aria-hidden="true"
      focusable="false"
      // shrink-0 stops the glyph deforming when it sits in a flex row next
      // to a label that wants to wrap.
      className={cn("shrink-0", className)}
      {...props}
    />
  );
}
