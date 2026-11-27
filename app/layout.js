import { Plus_Jakarta_Sans } from "next/font/google";

import "./globals.css";
import { site } from "@/content/site";
import { SkipLink } from "@/components/chrome/SkipLink";
import { Nav } from "@/components/chrome/Nav";
import { SmoothScroll } from "@/components/chrome/SmoothScroll";
import { MotionProvider } from "@/components/motion/MotionProvider";

/**
 * Root layout.
 *
 * Stays a Server Component. A `"use client"` here would ship the entire
 * site as client JavaScript and undo the performance budget — the client
 * boundary belongs as deep in the tree as possible (ARCHITECTURE.md §4).
 */

/**
 * TEMPORARY FONT LOADING.
 *
 * ARCHITECTURE.md §10 specifies self-hosted, subset WOFF2 files in
 * public/fonts, loaded with next/font/local: on a 3G connection a
 * third-party origin on the critical path is measurable against a 2.5s LCP
 * target. Those files do not exist yet, so both faces are loaded from
 * Google here as a bridge. Swap to next/font/local when they land.
 *
 * Subsets are already constrained to Latin + Latin Extended per
 * DESIGN_SYSTEM.md §1.6 — Latin Extended matters for partner names and
 * any future French or Portuguese.
 *
 * Both are variable fonts, so no `weight` is declared. Bodoni Moda is used
 * only at 32px and above (§1.1); Inter carries everything below it.
 */
// REDESIGN (type): one family for the whole site — Plus Jakarta Sans, a
// clean, modern geometric sans with a warm, open feel. Display lines use
// it at weight 600 with tight tracking; body copy at 400. Replaces the
// Bodoni Moda + Inter pairing, which read as too formal for a youth
// movement. Italic is loaded for emphasised words in headlines.
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

/**
 * SITE_URL is read from an environment variable rather than hardcoded.
 * SITEMAP.md §9 lists "domain" as an open blocker — DIFFO does not have a
 * confirmed production URL yet. Hardcoding a plausible-looking domain here
 * would be the exact same category of error this project has repeatedly
 * refused elsewhere (a fabricated statistic, an invented quote): a URL that
 * *looks* real, isn't, and would ship into Open Graph tags, canonical links
 * and JSON-LD as if it were fact. Falling back to localhost keeps local
 * builds working without ever presenting a fake domain as real.
 */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.name} | ${site.fullName}`,
    // Applies to every future page's own `title` (e.g. "Leadership | DIFFO")
    // once more routes exist; harmless now, with exactly one route.
    template: `%s | ${site.name}`,
  },
  description: site.tagline,
  /**
   * Open Graph + Twitter Card.
   * SITEMAP.md §5's own finding: "most traffic arrives from Instagram
   * links... the card *is* the first impression far more often than the
   * homepage is." Shipping with none of this was a real gap the audit
   * flagged — this is the fix. `images` resolves against `metadataBase`,
   * so it picks up app/opengraph-image.js automatically.
   */
  openGraph: {
    title: `${site.name} | ${site.fullName}`,
    description: site.tagline,
    url: "/",
    siteName: site.name,
    locale: "en",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.fullName}`,
    description: site.tagline,
  },
  // Explicit rather than assumed: this is a real site meant to be indexed,
  // not a staging build — worth stating rather than leaving to Next's
  // (currently equivalent) default, since the default is silent and this
  // is a decision.
  robots: { index: true, follow: true },
};

/**
 * `themeColor` tints mobile browser chrome (the address bar / status bar) to
 * match the brand rather than leaving it default grey. A single static value,
 * not a light/dark pair: DESIGN_SYSTEM.md §3.4 is explicit that this site
 * does not invert with system colour scheme — Paper/Ink alternate by
 * section, art-directed, never globally — so a `prefers-color-scheme` pair
 * here would contradict that and is deliberately not added.
 */
export const viewport = {
  themeColor: "#faf9f7",
};

export default function RootLayout({ children }) {
  return (
    // NOTE: `data-scroll-behavior="smooth"` is deliberately absent. Next 16
    // no longer overrides scroll-behavior during navigation, and adding that
    // attribute restores the old override — which would fight Lenis for
    // control of scroll position on route change (see SmoothScroll.js).
    <html lang="en" className={jakarta.variable}>
      <body className="min-h-dvh">
        {/* Required, not defensive, for `Reveal` (components/primitives/
            Reveal.js): it is a Client Component, so Next still renders it to
            HTML on the server using its *initial* state — `visible: false`
            — which means the raw server-rendered markup already contains
            `opacity:0` inline. A browser with JavaScript disabled (or a
            crawler that does not execute it) receives exactly that HTML and
            never runs the effect that would reveal it, so without this rule
            the content would be genuinely, permanently invisible to them —
            not a graceful-degradation nicety but a real accessibility and
            SEO gap this closes. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important;}`}</style>
        </noscript>

        {/* Wraps everything, not just `children`: Nav and the SkipLink also
            need to sit inside Lenis's context for its `root` mode to own the
            real window scroll from the very first paint — see SmoothScroll.js
            for why `root` mode (no wrapper div) is required, not a choice, on
            a page this dependent on `position: fixed` chrome. */}
        <SmoothScroll>
         <MotionProvider>
          {/* First focusable element in the document, by requirement. */}
          <SkipLink />

          {/* No props: Nav resolves its own `variant`/`tone` from the current
              route (hidden-until-scroll + over-media on the homepage,
              persistent + solid everywhere else) — see the comment in
              Nav.js. A future route with unusual needs can still override
              either prop explicitly. */}
          <Nav />

          {/* The SkipLink target.
              `scroll-mt`, not `pt`. Top padding here would push a full-height
              hero down by the height of the bar, so a `min-h-dvh` hero would
              overflow the viewport by exactly 72px and its scroll cue would sit
              below the fold. Scroll-margin achieves the same thing for the skip
              link — the target lands clear of the fixed bar — without adding
              any layout offset.

              Full-bleed heroes are designed to run underneath the bar anyway:
              the `over-media` nav tone sits transparent on top of them. The
              `split` and `plain` hero variants carry their own top padding,
              which clears the bar. */}
          <main id="main-content" className="scroll-mt-16 lg:scroll-mt-[72px]">
            {children}
          </main>
         </MotionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
