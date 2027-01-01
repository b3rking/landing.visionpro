import type { ContentStatus } from "./site";

/**
 * Member testimonials. Three slots mirroring the reference layout.
 *
 * NOTHING IS INVENTED: no quote, name or star row ships until the owner
 * supplies approved quotes and permission to publish them
 * (CLIENT-QUESTIONS.md §12.1). Every slot below is null, so the section
 * renders honest fill blanks; replace each with real content when it is
 * approved.
 */
export interface Testimonial {
  /** Approved quote text, or null while unconfirmed. */
  quote: string | null;
  /** Member name to publish, or null while permission is missing. */
  name: string | null;
  status: ContentStatus;
}

export const testimonials: Testimonial[] = [
  { quote: null, name: null, status: "placeholder" },
  { quote: null, name: null, status: "placeholder" },
  { quote: null, name: null, status: "placeholder" },
];
