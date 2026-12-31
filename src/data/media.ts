import type { ContentStatus } from "./site";

/**
 * Photography. Slots stay empty until the client supplies an owned/licensed
 * image and approves the duotone grade (CLIENT-QUESTIONS.md §8.1/§8.2).
 * Never ship a stock or invented image, and never present a slot as filled.
 *
 * DUMMY PREVIEW VALUES: the hero slot below is currently loaded with a
 * placeholder photo from public/media-placeholder/ (see its README) so the
 * duotone treatment and layout can be reviewed. It is NOT client content -
 * replace it with the owner's photograph before launch and delete the
 * placeholder folder.
 */
export interface PhotoSlot {
  /** Path of the supplied file, or null while pending. */
  src: string | null;
  /** Descriptive alt text. Required whenever src is set. */
  alt: string | null;
  /** Photographer/credit line, or null. */
  credit: string | null;
  /** Intrinsic pixel size of the supplied file. */
  width: number | null;
  height: number | null;
  status: ContentStatus;
}

/** The hero poster photograph (one owner-supplied action shot is enough). */
export const heroPhoto: PhotoSlot = {
  src: "/media-placeholder/hero-placeholder-02.jpg",
  alt: "Placeholder: a member squatting under a barbell while a coach spots her",
  credit:
    "Placeholder photo, Flickr via Openverse, CC BY - replace before launch",
  width: 1024,
  height: 682,
  status: "placeholder",
};

/**
 * A slot narrowed to render-ready values, or null while anything is
 * missing. Pages render the photo only when this returns non-null, so an
 * incomplete slot can never half-ship.
 */
export function readyPhoto(slot: PhotoSlot) {
  if (slot.src === null || slot.alt === null) return null;
  if (slot.width === null || slot.height === null) return null;
  return {
    src: slot.src,
    alt: slot.alt,
    width: slot.width,
    height: slot.height,
    credit: slot.credit,
  };
}
