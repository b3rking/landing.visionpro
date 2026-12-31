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
  /** Portrait slot; see media.ts and question 6.3. */
  portrait: string | null;
  status: ContentStatus;
}

export const trainers: Trainer[] = [
  {
    slug: "trainer-one",
    name: "Trainer one",
    role: "Head coach",
    specialties: ["Strength", "Mobility"],
    bio: "Placeholder bio: replace with approved wording.",
    portrait: null,
    status: "placeholder",
  },
  {
    slug: "trainer-two",
    name: "Trainer two",
    role: "Coach",
    specialties: ["Conditioning"],
    bio: "Placeholder bio: replace with approved wording.",
    portrait: null,
    status: "placeholder",
  },
  {
    slug: "trainer-three",
    name: "Trainer three",
    role: "Coach",
    specialties: ["Mobility", "Conditioning"],
    bio: "Placeholder bio: replace with approved wording.",
    portrait: null,
    status: "placeholder",
  },
];
