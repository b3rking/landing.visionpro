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
