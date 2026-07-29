/** @type {import('next').NextConfig} */
const nextConfig = {
  /**
   * images.qualities — ARCHITECTURE.md §9 called this "the single most
   * consequential line of configuration in the project," and the audit
   * found it had never actually been written: this file was still
   * create-next-app's empty boilerplate.
   *
   * Next 16 defaults `images.qualities` to `[75]` only. Any `quality` prop
   * not in this list is silently *coerced* to the nearest configured value
   * — no error, no warning, it just quietly doesn't do what it looks like
   * it does. The Wall renders 23 photographs, several sourced from
   * 4320×3488 originals; without this declared explicitly, there is no
   * verified control over what actually ships to the mid-range Android on
   * 3G this whole site is budgeted for, only an assumption that the
   * (currently single-value) default is adequate.
   *
   * 60 for a genuinely lighter option on the heaviest section (the Wall,
   * if the payload ever needs trimming further); 75 as the current default
   * used everywhere via next/image's own fallback.
   */
  images: {
    qualities: [60, 75],
    // AVIF before WebP: meaningfully smaller at equivalent visual quality
    // for photographic content, which is all this site serves. Next tries
    // each in order and falls back to the original format if the
    // requesting browser supports neither.
    formats: ["image/avif", "image/webp"],
  },

  /**
   * Baseline security headers. Not exhaustive — there is no user input, no
   * auth, no third-party embeds on this site yet — but `X-Content-Type-
   * Options` and a `Referrer-Policy` cost nothing and protect against real,
   * common classes of issue (MIME-sniffing, leaking the full referring URL
   * to every off-site link, including the ones in Footer). Computed once at
   * build time via `headers()`, not per-request via a proxy — ARCHITECTURE.md
   * §8 already reasoned through why this site has no need for `proxy.js`.
   */
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
