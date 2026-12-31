import type { ContentStatus } from "./site";

/**
 * Social proof. One slot: the gym's Google rating.
 *
 * DUMMY PREVIEW VALUES: the rating and review count below are made-up
 * numbers so the strip can be reviewed visually. They are NOT client data -
 * replace both with the real figures before launch (CLIENT-QUESTIONS.md
 * §12.4) and never ship a rating the owner has not confirmed.
 */
export interface Proof {
  /** Google rating out of 5, e.g. 4.8, or null while unconfirmed. */
  rating: number | null;
  /** Number of Google reviews the rating is based on, or null. */
  reviewCount: number | null;
  status: ContentStatus;
}

export const proof: Proof = {
  rating: 4.8,
  reviewCount: 132,
  status: "placeholder",
};
