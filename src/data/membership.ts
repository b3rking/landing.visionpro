import type { ContentStatus } from "./site";

/**
 * Membership plans. PLACEHOLDER rows: prices stay null until the client
 * approves them - never invent prices (CLIENT-QUESTIONS.md §7).
 */
export interface MembershipPlan {
  slug: string;
  name: string;
  /** Formatted price, or null while unapproved. */
  price: string | null;
  cadence: "month" | "year" | "visit";
  inclusions: string[];
  /** The plan the section highlights. PLACEHOLDER emphasis until the
   *  owner picks the plan to feature (CLIENT-QUESTIONS.md §7.7) - it reads
   *  as a "most popular" badge, so it must not be guessed forever. */
  featured?: boolean;
  status: ContentStatus;
}

export const membershipPlans: MembershipPlan[] = [
  {
    slug: "monthly",
    name: "Monthly",
    price: null,
    cadence: "month",
    inclusions: ["Placeholder inclusion"],
    status: "placeholder",
  },
  {
    slug: "annual",
    name: "Annual",
    price: null,
    cadence: "year",
    inclusions: ["Placeholder inclusion"],
    featured: true,
    status: "placeholder",
  },
  {
    slug: "day-pass",
    name: "Day pass",
    price: null,
    cadence: "visit",
    inclusions: ["Placeholder inclusion"],
    status: "placeholder",
  },
];
