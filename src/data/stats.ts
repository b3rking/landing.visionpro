import type { ContentStatus } from "./site";
import { proof } from "./proof";
import { schedule } from "./schedule";

/**
 * The three quick figures in the hero, mirroring the reference layout
 * (members, rating, weekly classes).
 *
 * DUMMY PREVIEW VALUES: the member count below is a made-up number so the
 * row can be reviewed visually - it is NOT client data. The rating comes
 * from proof.ts (also a dummy preview value), and the weekly class count is
 * derived from the placeholder timetable. Replace the member count with a
 * confirmed figure (CLIENT-QUESTIONS.md §12.2) before launch; set `value`
 * to null to render an honest fill blank in the meantime.
 */
export interface Stat {
  icon: string;
  label: string;
  /** Formatted figure, or null while unconfirmed (renders a fill blank). */
  value: string | null;
}

export const stats: Stat[] = [
  { icon: "users", label: "Happy members", value: "1,200+" },
  {
    icon: "star",
    label: "Google rating",
    value: proof.rating === null ? null : proof.rating.toFixed(1),
  },
  { icon: "calendar", label: "Classes a week", value: String(schedule.length) },
];

export const statsStatus: ContentStatus = "placeholder";
