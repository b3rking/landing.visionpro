import type { ContentStatus } from "./site";

/**
 * Photography slots. `src` stays null until a licensed/owned image arrives
 * (CLIENT-QUESTIONS.md §8); never hotlink stock images or publish a photo
 * without a credit and permission.
 *
 * When real files land in `src/assets/`, swap `src` for the imported
 * ImageMetadata so `astro:assets` can optimise them.
 */
export interface PhotoSlot {
  id: string;
  /** Where the image will be used. */
  use: string;
  alt: string;
  credit: string | null;
  src: string | null;
  status: ContentStatus;
}

export const photos: PhotoSlot[] = [
  {
    id: "hero",
    use: "Home hero poster",
    alt: "Placeholder: wide shot of the training floor",
    credit: null,
    src: null,
    status: "placeholder",
  },
  {
    id: "class-strength",
    use: "Classes grid",
    alt: "Placeholder: strength class in progress",
    credit: null,
    src: null,
    status: "placeholder",
  },
  {
    id: "trainer-one",
    use: "Trainer index",
    alt: "Placeholder: trainer portrait",
    credit: null,
    src: null,
    status: "placeholder",
  },
];
