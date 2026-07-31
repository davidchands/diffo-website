import { photos } from "@/content/photos";
import { videos } from "@/content/videos";

/**
 * Selectors over `content/`.
 * Spec: ARCHITECTURE.md §6.
 *
 * "Components never reach into `content/` directly; they receive data as
 * props." Pages compose from these selectors instead — which keeps
 * `page.js` readable (`getPhoto("edu-textbooks")` rather than a `.find()`
 * repeated at every call site) and means a typo'd id fails loudly in
 * development rather than rendering a broken image in production.
 */
export function getPhoto(id) {
  const photo = photos.find((p) => p.id === id);

  if (process.env.NODE_ENV !== "production" && !photo) {
    console.warn(`[content] no photo with id "${id}" in content/photos.js.`);
  }

  return photo;
}

export function getVideo(id) {
  const video = videos.find((v) => v.id === id);

  if (process.env.NODE_ENV !== "production" && !video) {
    console.warn(`[content] no video with id "${id}" in content/videos.js.`);
  }

  return video;
}
