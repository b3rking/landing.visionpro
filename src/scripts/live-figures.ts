/**
 * Live figures: keep the time-dependent figures honest in an open page.
 *
 * The server renders next class, today's row and the footer year from its
 * own clock, but a tab left open (or a cached page) outlives that moment.
 * This script re-evaluates the same timetable logic the server uses
 * (`lib/schedule.ts` runs on either side) against the gym's time zone,
 * every minute and whenever the tab wakes up. Without JavaScript the
 * server-rendered values simply stay as they are at load.
 */
import { schedule, weekdays } from "../data/schedule";
import { gymNow, nextClass } from "../lib/schedule";

const MINUTE = 60_000;

function tick() {
  const now = gymNow();

  // Footer year (client clock is fine: a year edge differs by hours at most).
  const yearEl = document.querySelector("[data-footer-year]");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // The hero's next-class strip.
  const next = nextClass(schedule, now);
  const nameEl = document.querySelector("[data-next-name]");
  const timeEl = document.querySelector("[data-next-time]");
  if (nameEl && timeEl && next) {
    nameEl.textContent = next.className;
    timeEl.textContent = `${next.day} ${next.time}`;
  }

  // The schedule sheet: today's day block, the next class row.
  const today = weekdays[now.todayIndex];
  for (const day of document.querySelectorAll<HTMLElement>(
    ".sheet__day[data-day]",
  )) {
    day.classList.toggle("is-today", day.dataset.day === today);
  }
  for (const row of document.querySelectorAll<HTMLElement>(
    ".sheet__row[data-entry-id]",
  )) {
    row.classList.toggle("is-next", row.dataset.entryId === next?.id);
  }
}

tick();

// Re-check every minute, plus on wake-up so a background tab returns honest.
setInterval(tick, MINUTE);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) tick();
});
window.addEventListener("pageshow", tick);
