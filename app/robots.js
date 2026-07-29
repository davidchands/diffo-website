/**
 * robots.js
 * Spec: ARCHITECTURE.md §3.
 *
 * A `sitemap.js` is deliberately NOT added alongside this yet. With exactly
 * one real route (`/`), a sitemap would either list just that one URL (near-
 * zero value) or hardcode the pillar/join routes SITEMAP.md commits to
 * before their pages exist — creating sitemap entries that 404. That is the
 * same category of mistake this project has repeatedly refused elsewhere:
 * presenting something as real before it is. Add `sitemap.js` once more
 * routes exist to actually list.
 */
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
  };
}
