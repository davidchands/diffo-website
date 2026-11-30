"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";

import { cn } from "@/lib/cn";
import { navAction, navLabels, navLinks } from "@/content/site";
import { Button } from "@/components/primitives/Button";
import { IconButton } from "@/components/primitives/IconButton";

/**
 * MobileMenu — a full-screen Ink sheet carrying the six destinations.
 * Spec: COMPONENTS.md §3.
 *
 * Deliberately not a slide-in drawer covering 80% of the screen, and not a
 * hamburger that morphs into an X with a spring. Six links on a phone
 * deserve the whole screen and none of the theatre.
 *
 * The sheet stays mounted and is toggled with `inert` rather than being
 * conditionally rendered, so the exit transition can play out. `inert`
 * removes it from both the tab order and the accessibility tree while
 * closed, which is what makes an always-mounted overlay safe.
 */
export function MobileMenu({ id, open, onClose }) {
  const pathname = usePathname();
  const panelRef = useRef(null);

  /**
   * Everything that has to happen while the sheet is open:
   * lock background scroll, move focus in, trap Tab, and close on Escape.
   *
   * Kept in one effect because these are one behaviour, not four — and
   * because they must be torn down together. A stray scroll lock left
   * behind is the classic modal bug.
   */
  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    if (!panel) return;

    // 1 · Lock background scroll. Without this the page behind scrolls
    //     under the sheet on touch, which feels broken.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // 2 · Move focus into the sheet. The close button is the correct first
    //     stop: it is the escape hatch, and starting on the first link
    //     would make dismissing the sheet a six-tab journey.
    const focusables = () =>
      Array.from(
        panel.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
    focusables()[0]?.focus();

    // 3 · Trap Tab, and close on Escape.
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const items = focusables();
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];

      // Wrap in both directions so focus can never escape to the page
      // behind, which is inert but still present in the document.
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  return (
    <div
      id={id}
      ref={panelRef}
      // A full-screen overlay that traps focus and closes on Escape is a
      // dialog, and naming it one is what tells assistive technology to
      // treat the page behind as unavailable. `inert` handles that for the
      // DOM; `aria-modal` handles it for the accessibility tree.
      role="dialog"
      aria-modal="true"
      aria-label={navLabels.menu}
      inert={!open}
      className={cn(
        "fixed inset-0 z-60 flex flex-col bg-ink text-paper lg:hidden",
        // Rises on the Focus curve at 240ms; leaves on the Exit curve at
        // 180ms. Leaving is always faster than arriving
        // (DESIGN_SYSTEM.md §12.1).
        open
          ? "translate-y-0 opacity-100 duration-[240ms] ease-focus"
          : "pointer-events-none translate-y-4 opacity-0 duration-[180ms] ease-exit",
        "transition-[opacity,transform]",
      )}
    >
      <div className="flex h-16 items-center justify-end px-5">
        {/* On Ink, both the icon colour and the focus ring have to invert:
            Iris on Ink measures ~2.2:1 and fails contrast, so the ring
            switches to Paper (DESIGN_SYSTEM.md §3.3). */}
        <IconButton
          as={X}
          label={navLabels.closeMenu}
          onClick={onClose}
          className="text-paper hover:bg-paper/8 active:bg-paper/12 focus-visible:outline-paper"
        />
      </div>

      <nav
        aria-label={navLabels.menu}
        className="flex flex-1 flex-col justify-between px-5 pb-10"
      >
        <ul className="flex flex-col gap-1">
          {navLinks.map((link, index) => {
            const current =
              pathname === link.href || pathname.startsWith(`${link.href}/`);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  aria-current={current ? "page" : undefined}
                  // Links stagger in at 40ms. The delay applies only while
                  // opening — on close everything leaves together, because
                  // a staggered exit reads as hesitation.
                  style={{ transitionDelay: open ? `${index * 40}ms` : "0ms" }}
                  className={cn(
                    // Display M, so this is legitimately Bodoni: the family
                    // is only permitted at 32px and above
                    // (DESIGN_SYSTEM.md §1.1).
                    "block py-2 font-display text-[clamp(2rem,9vw,2.5rem)] leading-[1.05] tracking-[-0.012em]",
                    "transition-[opacity,transform] duration-[240ms] ease-focus",
                    "focus-visible:outline-paper",
                    open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                    current ? "opacity-100" : "opacity-72",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* The call to action closes the sheet, at Large — the one place on
            a phone where the primary action gets full width. */}
        <Button
          href={navAction.href}
          variant="primary"
          size="lg"
          onClick={onClose}
          className="mt-10 w-full focus-visible:outline-paper"
        >
          {navAction.label}
        </Button>
      </nav>
    </div>
  );
}
