import { navLabels } from "@/content/site";

/**
 * SkipLink — hidden until focused, then the first thing a keyboard user
 * reaches. Spec: COMPONENTS.md §3.
 *
 * Non-negotiable, and it must be the first focusable element in the
 * document. Without it, every keyboard and screen-reader visitor tabs
 * through six navigation links on every single page before reaching
 * content.
 *
 * It is deliberately visible when focused rather than permanently
 * screen-reader-only: sighted keyboard users need to see where focus went.
 * `sr-only` + `focus:not-sr-only` is the standard pairing for that.
 */
export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:inline-flex focus:h-11 focus:items-center focus:rounded-full focus:bg-iris focus:px-6 focus:text-[16px] focus:font-medium focus:text-paper focus:outline-ink"
    >
      {navLabels.skipToContent}
    </a>
  );
}
