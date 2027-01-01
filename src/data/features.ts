import type { ContentStatus } from "./site";

/**
 * The five-up feature strip under the hero. PLACEHOLDER labels: the strip
 * mirrors the reference layout, but every claim must be confirmed by the
 * owner before launch (CLIENT-QUESTIONS.md §1.6). Icon names key into
 * Icon.astro's registry.
 */
export interface Feature {
  icon: string;
  label: string;
}

export const features: Feature[] = [
  { icon: "dumbbell", label: "Modern equipment" },
  { icon: "heart-pulse", label: "Expert trainers" },
  { icon: "leaf", label: "Wellness programs" },
  { icon: "users", label: "Supportive community" },
  { icon: "badge-check", label: "Flexible membership" },
];

export const featuresStatus: ContentStatus = "placeholder";
