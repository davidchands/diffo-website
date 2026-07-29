import { photos } from "@/content/photos";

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
