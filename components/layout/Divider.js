import { cn } from "@/lib/cn";

/**
 * Divider — a 1px hairline.
 * Spec: DESIGN_SYSTEM.md §7.1.
 *
 * The site's only separator. Not a shadow, not a border-and-shadow
 * combination, not a grey box — a single hairline at Ink 8–12%. 95% of the
 * site carries no shadow at all; where content genuinely needs a seam
 * (between the footer's wordmark and its link columns, for instance), this
 * is what draws it.
 */
export function Divider({ className, ...props }) {
  return (
    <hr
      className={cn("border-0 border-t border-ink/12", className)}
      {...props}
    />
  );
}
