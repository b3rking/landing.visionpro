import type { ContentStatus } from "./site";

/**
 * Home page copy. PLACEHOLDER until approved wording arrives - see
 * CLIENT-QUESTIONS.md and TODO.md §4. Never treat these strings as final.
 */
export interface HeroCopy {
  headline: string;
  sentence: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  status: ContentStatus;
}

export const hero: HeroCopy = {
  headline: "Train on your terms",
  sentence: "Strength, conditioning and mobility for every level.",
  primary: { label: "Join", href: "/#join" },
  secondary: { label: "See classes", href: "/#classes" },
  status: "placeholder",
};

export const homeMeta = {
  description:
    "Vision Pro is a gym for strength, conditioning and mobility classes.",
  status: "placeholder" as ContentStatus,
};
