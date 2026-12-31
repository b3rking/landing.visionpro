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
  /** Image slot; see media.ts and question 8. */
  image: string | null;
  status: ContentStatus;
}

export const classes: GymClass[] = [
  {
    slug: "strength",
    name: "Strength",
    description: "Placeholder description: replace with approved class copy.",
    level: "All levels",
    durationMinutes: 45,
    image: null,
    status: "placeholder",
  },
  {
    slug: "conditioning",
    name: "Conditioning",
    description: "Placeholder description: replace with approved class copy.",
    level: "All levels",
    durationMinutes: 30,
    image: null,
    status: "placeholder",
  },
  {
    slug: "mobility",
    name: "Mobility",
    description: "Placeholder description: replace with approved class copy.",
    level: "Beginner",
    durationMinutes: 60,
    image: null,
    status: "placeholder",
  },
];
