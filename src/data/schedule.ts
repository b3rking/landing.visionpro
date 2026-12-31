import type { GymClass } from "./classes";
import type { ContentStatus } from "./site";

/**
 * Weekly timetable. PLACEHOLDER rows until the client sends the real
 * schedule, time zone and booking links (CLIENT-QUESTIONS.md §5).
 */
export type Weekday = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";

export const weekdays: Weekday[] = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
];

export interface ScheduleEntry {
  id: string;
  day: Weekday;
  /** 24h local time, in site.contact.timeZone. */
  time: string;
  className: string;
  level: GymClass["level"];
  trainer: string;
  status: ContentStatus;
}

export const schedule: ScheduleEntry[] = [
  {
    id: "mon-0700-conditioning",
    day: "Mon",
    time: "07:00",
    className: "Conditioning",
    level: "All levels",
    trainer: "Trainer two",
    status: "placeholder",
  },
  {
    id: "mon-1800-strength",
    day: "Mon",
    time: "18:00",
    className: "Strength",
    level: "All levels",
    trainer: "Trainer one",
    status: "placeholder",
  },
  {
    id: "tue-1900-mobility",
    day: "Tue",
    time: "19:00",
    className: "Mobility",
    level: "Beginner",
    trainer: "Trainer one",
    status: "placeholder",
  },
  {
    id: "wed-1800-strength",
    day: "Wed",
    time: "18:00",
    className: "Strength",
    level: "All levels",
    trainer: "Trainer one",
    status: "placeholder",
  },
  {
    id: "wed-1930-conditioning",
    day: "Wed",
    time: "19:30",
    className: "Conditioning",
    level: "All levels",
    trainer: "Trainer two",
    status: "placeholder",
  },
  {
    id: "thu-0700-strength",
    day: "Thu",
    time: "07:00",
    className: "Strength",
    level: "All levels",
    trainer: "Trainer two",
    status: "placeholder",
  },
  {
    id: "fri-1800-mobility",
    day: "Fri",
    time: "18:00",
    className: "Mobility",
    level: "Beginner",
    trainer: "Trainer one",
    status: "placeholder",
  },
  {
    id: "sat-0900-conditioning",
    day: "Sat",
    time: "09:00",
    className: "Conditioning",
    level: "All levels",
    trainer: "Trainer two",
    status: "placeholder",
  },
  {
    id: "sat-1000-strength",
    day: "Sat",
    time: "10:00",
    className: "Strength",
    level: "All levels",
    trainer: "Trainer one",
    status: "placeholder",
  },
  {
    id: "sun-1000-mobility",
    day: "Sun",
    time: "10:00",
    className: "Mobility",
    level: "Beginner",
    trainer: "Trainer two",
    status: "placeholder",
  },
];
