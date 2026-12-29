/** Every photo in /public/photos has a 2400px master and an 1100px "-sm" copy. */
const isPhoto = (src: string) => src.startsWith("/photos/") && !src.endsWith("-sm.webp");

/** The small copy, for cards and thumbnails. */
export const small = (src: string) => (isPhoto(src) ? src.replace(/\.webp$/, "-sm.webp") : src);

/** A tiny blurred copy: the photo's own colours as light around its frame. */
export const ambient = (src: string) => (isPhoto(src) ? src.replace(/\.webp$/, "-bg.webp") : src);

/** Attributes for a full-screen <img>: phones download the small copy. */
export const fullScreen = (src: string) =>
  isPhoto(src)
    ? { src, srcSet: `${small(src)} 1100w, ${src} 2400w`, sizes: "100vw" }
    : { src };

/*
 * One photo, one place. Files are named after the slot they fill, so nothing repeats:
 *   /photos/g/<project>-1..4   three gallery frames, then the closing shot of that project
 *   /photos/p/<project>        the project's own photo
 *   /photos/s/<service>-0..7   page hero, home deck, closing shot, "explore more", four deliverables
 */
export const projectPhotos = (id: string) => ({
  gallery: [1, 2, 3].map((n) => `/photos/g/${id}-${n}.webp`),
  closing: `/photos/g/${id}-4.webp`,
});

export const servicePhotos = (slug: string) => ({
  card: `/photos/s/${slug}-1.webp`,
  closing: `/photos/s/${slug}-2.webp`,
  next: `/photos/s/${slug}-3.webp`,
  deliverables: [4, 5, 6, 7].map((n) => `/photos/s/${slug}-${n}.webp`),
});
