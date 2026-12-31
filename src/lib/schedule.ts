import { weekdays, type ScheduleEntry } from "../data/schedule";
import { site } from "../data/site";

/** Minutes since midnight from a "HH:MM" time. */
export const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return (hours ?? 0) * 60 + (minutes ?? 0);
};

export interface GymNow {
  /** Monday-first index into weekdays. */
  todayIndex: number;
  /** Minutes since midnight in the gym's time zone. */
  minutes: number;
}

/** The current day and time in the gym's time zone (server or client). */
export function gymNow(date: Date = new Date()): GymNow {
  const parts = new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: site.contact.timeZone,
  }).formatToParts(date);
  const part = (type: string) =>
    parts.find((item) => item.type === type)?.value ?? "";

  const jsDay = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(
    part("weekday"),
  );

  return {
    todayIndex: jsDay === 0 ? 6 : jsDay === -1 ? 0 : jsDay - 1,
    minutes: Number(part("hour") || 0) * 60 + Number(part("minute") || 0),
  };
}

/** The next class in cyclic week order, or undefined when the timetable is empty. */
export function nextClass(
  entries: ScheduleEntry[],
  now: GymNow = gymNow(),
): ScheduleEntry | undefined {
  const minutesPerWeek = 7 * 24 * 60;

  return entries
    .map((entry) => {
      const dayOffset = (weekdays.indexOf(entry.day) - now.todayIndex + 7) % 7;
      const offset = dayOffset * 1440 + toMinutes(entry.time) - now.minutes;
      return { entry, offset: offset > 0 ? offset : offset + minutesPerWeek };
    })
    .sort((a, b) => a.offset - b.offset)[0]?.entry;
}
