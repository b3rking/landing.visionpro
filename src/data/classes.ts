import type { ContentStatus } from "./site";

/**
 * Class catalogue. PLACEHOLDER entries until the client supplies approved
 * names, descriptions, levels and durations (CLIENT-QUESTIONS.md §4).
 */
export interface GymClass {
  slug: string;
  name: string;
  description: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All levels";
  durationMinutes: number;
  /** Icon name for the class card label (Icon.astro registry). */
  icon: string;
  status: ContentStatus;
}

/**
 * Class images live in media.ts (classImages), keyed by slug - question 8.
 */
export const classes: GymClass[] = [
  {
    slug: "strength",
    name: "Strength",
    description: "Placeholder description: replace with approved class copy.",
    level: "All levels",
    durationMinutes: 45,
    icon: "dumbbell",
    status: "placeholder",
  },
  {
    slug: "conditioning",
    name: "Conditioning",
    description: "Placeholder description: replace with approved class copy.",
    level: "All levels",
    durationMinutes: 30,
    icon: "heart-pulse",
    status: "placeholder",
  },
  {
    slug: "mobility",
    name: "Mobility",
    description: "Placeholder description: replace with approved class copy.",
    level: "Beginner",
    durationMinutes: 60,
    icon: "leaf",
    status: "placeholder",
  },
];
