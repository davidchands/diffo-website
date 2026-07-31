import { ImageResponse } from "next/og";
import { site } from "@/content/site";

/**
 * Default social share card.
 * Spec: ARCHITECTURE.md §3; audit finding under SEO.
 *
 * SITEMAP.md §5's own finding: "most traffic arrives from Instagram
 * links... the card *is* the first impression far more often than the
 * homepage is." Before this, the site had none at all — a real gap for a
 * project whose stated primary audience arrives via shared links.
 *
 * Deliberately typographic, not photographic: the honest options right now
 * are a genuine on-brand card using only what already exists (the palette,
 * the tagline), or a hero photograph cropped to guess at a good 1200×630
 * frame with no design review. This does the former. It does not attempt to
 * set the actual Bodoni Moda face — `next/og`'s renderer needs a font file
 * read from disk, and fetching/bundling one for a single generated image is
 * more risk (a missing or malformed file fails the build) than the visual
 * gain justifies before the real wordmark asset exists. The generic serif
 * fallback keeps the same silhouette the site's own CSS falls back to
 * (`--font-display: var(--font-bodoni), Georgia, serif`).
 */

export const alt = `${site.name} | ${site.fullName}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          // Ink, from app/globals.css's --color-ink — kept as a literal
          // here since ImageResponse renders outside the page's own CSS
          // custom properties.
          backgroundColor: "#0a0a0b",
          padding: "80px 96px",
        }}
      >
        <div
          style={{
            fontFamily: "serif",
            fontSize: 220,
            color: "#faf9f7",
            letterSpacing: "-0.04em",
            lineHeight: 0.9,
          }}
        >
          {site.name}
        </div>
        <div
          style={{
            marginTop: 32,
            fontFamily: "sans-serif",
            fontSize: 40,
            color: "rgba(250, 249, 247, 0.72)",
          }}
        >
          {site.tagline}
        </div>
      </div>
    ),
    { ...size },
  );
}
