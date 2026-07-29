import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

/**
 * IconButton — a square, fully-round control with no visible label.
 * Spec: DESIGN_SYSTEM.md §8, COMPONENTS.md §9.
 *
 * Used for menu, close, and lightbox controls, and nothing else. Because it
 * has no visible text, `label` is required rather than optional: it becomes
 * the accessible name, and an unlabelled icon control is invisible to a
 * screen reader.
 *
 * Minimum 44x44 hit area at every size, per DESIGN_SYSTEM.md §8.2.
 */
export function IconButton({
  as: Glyph,
  label,
  size = 24,
  className,
  // Declared explicitly rather than left to the props spread. In React 19
  // `ref` is an ordinary prop on function components, but callers that need
  // one — Nav returns focus to the menu trigger after the sheet closes —
  // should be able to see that it is supported.
  ref,
  ...props
}) {
  if (process.env.NODE_ENV !== "production" && !label) {
    console.warn(
      "[IconButton] `label` is required — it is the control's accessible name.",
    );
  }

  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      className={cn(
        "inline-flex h-11 w-11 items-center justify-center rounded-full",
        "text-ink transition-colors duration-[150ms] ease-focus",
        "hover:bg-ink/8 active:bg-ink/12",
        className,
      )}
      {...props}
    >
      <Icon as={Glyph} size={size} />
    </button>
  );
}
