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
 * Trainer portraits and class images, keyed by the slug in trainers.ts /
 * classes.ts. Same dummy-preview state as the hero slot: every entry is a
 * placeholder photo from public/media-placeholder/ (see its README) until
 * the owner supplies approved portraits and class photos (§6.3, §8.1).
 */
export const trainerPhotos: Record<string, PhotoSlot> = {
  "trainer-one": {
    src: "/media-placeholder/trainer-one.jpg",
    alt: "Placeholder: trainer standing with a kettlebell over one shoulder",
    credit: "Placeholder photo, Flickr via Openverse, CC BY",
    width: 360,
    height: 522,
    status: "placeholder",
  },
  "trainer-two": {
    src: "/media-placeholder/trainer-two.jpg",
    alt: "Placeholder: trainer in a black shirt standing in the gym",
    credit: "Placeholder photo, Flickr via Openverse, CC BY",
    width: 500,
    height: 340,
    status: "placeholder",
  },
  "trainer-three": {
    src: "/media-placeholder/trainer-three.jpg",
    alt: "Placeholder: trainer with crossed arms next to a dumbbell rack",
    credit: "Placeholder photo, Flickr via Openverse, CC BY",
    width: 770,
    height: 1024,
    status: "placeholder",
  },
};

export const classImages: Record<string, PhotoSlot> = {
  strength: {
    src: "/media-placeholder/class-strength.jpg",
    alt: "Placeholder: a lifter pulling a loaded barbell from the floor",
    credit: "Placeholder photo, Flickr via Openverse, CC BY",
    width: 1024,
    height: 680,
    status: "placeholder",
  },
  conditioning: {
    src: "/media-placeholder/class-conditioning.jpg",
    alt: "Placeholder: a member throwing a medicine ball mid-crunch",
    credit: "Placeholder photo, Flickr via Openverse, CC BY",
    width: 1024,
    height: 768,
    status: "placeholder",
  },
  mobility: {
    src: "/media-placeholder/class-mobility.jpg",
    alt: "Placeholder: a class holding a warrior pose on yoga mats",
    credit: "Placeholder photo, Flickr via Openverse, CC BY",
    width: 1024,
    height: 768,
    status: "placeholder",
  },
};

/**
 * The About section photograph. Same dummy-preview state as the hero slot:
 * a placeholder photo reused from public/media-placeholder/ until the owner
 * supplies an approved image (§8.1).
 */
export const aboutPhoto: PhotoSlot = {
  src: "/media-placeholder/class-strength.jpg",
  alt: "Placeholder: a lifter pulling a loaded barbell from the floor",
  credit: "Placeholder photo, Flickr via Openverse, CC BY",
  width: 1024,
  height: 680,
  status: "placeholder",
};

/**
 * A slot narrowed to render-ready values, or null while anything is
 * missing. Pages render the photo only when this returns non-null, so an
 * incomplete slot can never half-ship. Registry lookups may miss, so an
 * undefined slot also reads as pending.
 */
export function readyPhoto(slot: PhotoSlot | undefined) {
  if (!slot) return null;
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
