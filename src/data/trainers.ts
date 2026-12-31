import type { ContentStatus } from "./site";

/**
 * Trainer index. PLACEHOLDER profiles until the client supplies approved
 * names, bios, credentials, portraits and permissions (CLIENT-QUESTIONS.md §6).
 */
export interface Trainer {
  slug: string;
  name: string;
  role: string;
  specialties: string[];
  bio: string;
  status: ContentStatus;
}

/**
 * Portraits live in media.ts (trainerPhotos), keyed by slug - question 6.3.
 */
export const trainers: Trainer[] = [
  {
    slug: "trainer-one",
    name: "Trainer one",
    role: "Head coach",
    specialties: ["Strength", "Mobility"],
    bio: "Placeholder bio: replace with approved wording.",
    status: "placeholder",
  },
  {
    slug: "trainer-two",
    name: "Trainer two",
    role: "Coach",
    specialties: ["Conditioning"],
    bio: "Placeholder bio: replace with approved wording.",
    status: "placeholder",
  },
  {
    slug: "trainer-three",
    name: "Trainer three",
    role: "Coach",
    specialties: ["Mobility", "Conditioning"],
    bio: "Placeholder bio: replace with approved wording.",
    status: "placeholder",
  },
];
