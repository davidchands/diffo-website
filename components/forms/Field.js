import { cn } from "@/lib/cn";

/**
 * Field — a labelled form control.
 * Spec: DESIGN_SYSTEM.md §14, COMPONENTS.md §12.
 *
 * 52px height, radius-lg, Paper fill. Label always above the input, never a
 * placeholder standing in for one — placeholder-as-label fails accessibility
 * (it has no programmatic association with the input at all), disappears
 * the moment someone starts typing, and looks cheap on a phone.
 *
 * FIX, caught while building this — the first form on the site: the
 * DESIGN_SYSTEM.md spec for this component calls for a resting border of
 * `border-ink/12`. Computed against Paper, that measures under 2:1 — well
 * short of the 3:1 WCAG 1.4.11 minimum for a UI component's boundary, the
 * same category of bug the pre-existing Button audit already found and
 * fixed at `/48`. A form field's edges need to be at least as perceivable
 * as a button's; this ships with the corrected value rather than
 * reproducing a documented mistake for the first time it's actually built.
 *
 * Validates on blur, not on keystroke (COMPONENTS.md §12): flagging an error
 * while someone is mid-word is hostile. The parent form marks a field
 * `touched` after its first blur and passes `error` down from then on.
 */
export function Field({
  as: Component = "input",
  type = "text",
  label,
  id,
  error,
  hint,
  required,
  className,
  ...props
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-body font-medium text-ink">
        {label}
        {!required && <span className="text-ink/52"> (optional)</span>}
      </label>

      <Component
        id={id}
        type={Component === "input" ? type : undefined}
        required={required}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={cn(
          "mt-2 w-full rounded-lg border bg-paper px-4 text-body text-ink transition-colors duration-150 ease-focus",
          "placeholder:text-ink/32",
          "focus-visible:border-iris",
          Component === "textarea" ? "min-h-32 py-3" : "h-13",
          error ? "border-alert" : "border-ink/48",
        )}
        {...props}
      />

      {error ? (
        <p id={`${id}-error`} className="mt-2 text-caption text-alert">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-2 text-caption text-ink/65">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
