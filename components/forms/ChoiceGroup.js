import { cn } from "@/lib/cn";

/**
 * ChoiceGroup — a labelled set of pill choices, radio or checkbox.
 * Spec: COMPONENTS.md §12 ("radio or checkbox set rendered as pill Tags
 * rather than default controls").
 *
 * A real `<fieldset>`/`<legend>` pair, not a styled `<div>` — the group as
 * a whole needs one accessible name, and the native inputs underneath
 * (visually hidden, not `display:none`'d — display:none removes them from
 * both the tab order and the accessibility tree, which is not what "hidden
 * but keyboard operable" means) carry the actual semantics, keyboard
 * behaviour, and checked state a screen reader or keyboard user depends on.
 * The pill is purely the visual layer on top.
 */
export function ChoiceGroup({
  legend,
  name,
  options,
  multiple = false,
  value,
  onChange,
  required,
  error,
}) {
  const type = multiple ? "checkbox" : "radio";
  const selected = multiple ? value ?? [] : value;

  const toggle = (optionValue) => {
    if (!multiple) {
      onChange(optionValue);
      return;
    }
    const next = selected.includes(optionValue)
      ? selected.filter((v) => v !== optionValue)
      : [...selected, optionValue];
    onChange(next);
  };

  return (
    <fieldset>
      <legend className="text-body font-medium text-ink">
        {legend}
        {!required && <span className="text-ink/52"> (optional)</span>}
      </legend>

      <div className="mt-3 flex flex-wrap gap-2" role="group">
        {options.map((option) => {
          const checked = multiple
            ? selected.includes(option.value)
            : selected === option.value;

          return (
            <label
              key={option.value}
              className={cn(
                "relative inline-flex cursor-pointer items-center rounded-full border px-4 py-2 text-body transition-colors duration-150 ease-focus",
                checked
                  ? "border-iris bg-iris/8 text-ink"
                  : "border-ink/32 text-ink/72 hover:border-ink/48",
                // The visually-hidden native input still needs to show a
                // focus ring on the pill when it's the one keyboard focus is
                // on — :has() lets the label react to its own descendant's
                // focus state without any JS.
                "has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-iris",
              )}
            >
              <input
                type={type}
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => toggle(option.value)}
                className="sr-only"
              />
              {option.label}
            </label>
          );
        })}
      </div>

      {error && <p className="mt-2 text-caption text-alert">{error}</p>}
    </fieldset>
  );
}
