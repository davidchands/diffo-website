/**
 * The video manifest, mirroring content/photos.js's own pattern: one entry
 * per clip, alt/caption written once and reused everywhere it appears.
 *
 * All three were shot on a phone in portrait and supplied as HEVC .mp4
 * files, a codec Chrome on Android (this site's primary device) does not
 * play natively. Re-encoded to H.264 at 720p width (public/videos/*.mp4),
 * cutting file size by roughly 3 to 6 times in the process. The original
 * files are kept outside public/ rather than deleted, in case a higher-
 * quality re-encode is ever needed.
 *
 * `poster` frames were chosen by actually scrubbing each clip for the
 * moment that best represents it, not just grabbing the first frame — the
 * paint night's first few seconds are a static shot of the roofline, for
 * instance, which tells a visitor nothing.
 */
export const videos = [
  {
    id: "paint-night",
    src: "/videos/paint-night.mp4",
    poster: "/videos/paint-night-poster.jpg",
    posterWidth: 720,
    posterHeight: 1282,
    alt: "Young people painting together at sunset on a beachfront deck in Dar es Salaam, easels and balloons around them.",
    caption: "Coco Beach paint night, in motion.",
    consent: "pending",
  },
  {
    id: "kitabu-na-mimi-assembly",
    src: "/videos/kitabu-na-mimi-assembly.mp4",
    poster: "/videos/kitabu-na-mimi-assembly-poster.jpg",
    posterWidth: 720,
    posterHeight: 1280,
    alt: "Students performing on stage at a school assembly for the Kitabu na Mimi program.",
    caption: "Kitabu na Mimi day at Bethsaida.",
    consent: "pending",
  },
  {
    // "-video" suffix is deliberate: content/photos.js already has an
    // unrelated still photo with the id "football-match" (a different
    // gathering, IMG-20260207-WA0054.jpg). Same id in two separate
    // manifests isn't a real collision (getPhoto and getVideo never look in
    // each other's array), but it reads as one, so it's named to avoid any
    // confusion at a glance.
    id: "football-match-video",
    src: "/videos/football-match.mp4",
    poster: "/videos/football-match-poster.jpg",
    posterWidth: 720,
    posterHeight: 1280,
    alt: "A five-a-side football match in progress on a floodlit coastal pitch.",
    caption: "A five-a-side match, coastal pitch.",
    consent: "pending",
  },
];
