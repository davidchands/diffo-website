import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes with conditional logic.
 *
 * clsx resolves conditionals; twMerge resolves conflicts so that a class
 * passed in by a caller wins over a component's own default rather than
 * losing to CSS source order. Without it, `<Button className="bg-ink">`
 * would silently do nothing.
 *
 * Spec: docs/ARCHITECTURE.md §6
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
