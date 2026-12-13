/** Pure maths for the binge planner. Dates are "YYYY-MM-DD" calendar days, never moments in time. */

import type { MediaType } from "@/types";

export const SCOPES = ["all", "infinity", "multiverse", "films"] as const;
export type Scope = (typeof SCOPES)[number];

export const MIN_HOURS = 0.5;
export const MAX_HOURS = 12;
export const MAX_DATE = "2099-12-31";

export interface PlannerTitle {
  slug: string;
  title: string;
  type: MediaType;
  saga: "infinity" | "multiverse";
  /** null when the running time is not known. */
  minutes: number | null;
}

export interface PlannerSettings {
  scope: Scope;
  hours: number;
  /** null means "today", so the plan moves on if the visitor comes back another day. */
  start: string | null;
  skipWatched: boolean;
}

export const DEFAULT_SETTINGS: PlannerSettings = { scope: "all", hours: 3, start: null, skipWatched: true };

/* Dates. UTC is used only as a calendar without daylight saving. */

const DAY_MS = 86_400_000;

function toUtc(iso: string): number {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

export function isValidDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value > MAX_DATE) return false;
  const ms = toUtc(value);
  return !Number.isNaN(ms) && new Date(ms).toISOString().slice(0, 10) === value;
}

/** The calendar day a moment falls on in the visitor's own time zone. */
export function localDate(date: Date): string {
  const pad = (n: number, size: number) => String(n).padStart(size, "0");
  return `${pad(date.getFullYear(), 4)}-${pad(date.getMonth() + 1, 2)}-${pad(date.getDate(), 2)}`;
}

export function addDays(iso: string, days: number): string {
  return new Date(toUtc(iso) + days * DAY_MS).toISOString().slice(0, 10);
}

/** Whole days from one date to another. Negative when `to` is earlier. */
export function daysBetween(from: string, to: string): number {
  return Math.round((toUtc(to) - toUtc(from)) / DAY_MS);
}

export function formatDate(iso: string, style: "long" | "short" = "long"): string {
  const name = style === "long" ? "long" : "short";
  return new Intl.DateTimeFormat("en-US", {
    weekday: name,
    month: name,
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(toUtc(iso));
}

/* Choices */

export function isValidHours(value: unknown): value is number {
  return typeof value === "number" && value >= MIN_HOURS && value <= MAX_HOURS;
}

/** Saved choices, with anything missing or broken replaced by its default. */
export function parseSettings(raw: string | null): PlannerSettings {
  if (!raw) return DEFAULT_SETTINGS;
  try {
    const saved = JSON.parse(raw) as Partial<Record<keyof PlannerSettings, unknown>> | null;
    if (!saved || typeof saved !== "object") return DEFAULT_SETTINGS;
    return {
      scope: SCOPES.find((s) => s === saved.scope) ?? DEFAULT_SETTINGS.scope,
      hours: isValidHours(saved.hours) ? saved.hours : DEFAULT_SETTINGS.hours,
      start: isValidDate(saved.start) ? saved.start : null,
      skipWatched: typeof saved.skipWatched === "boolean" ? saved.skipWatched : DEFAULT_SETTINGS.skipWatched,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function titlesInScope(titles: PlannerTitle[], scope: Scope): PlannerTitle[] {
  if (scope === "all") return titles;
  if (scope === "films") return titles.filter((t) => t.type === "MOVIE");
  return titles.filter((t) => t.saga === scope);
}

/* Schedule */

export interface PlannedPart {
  slug: string;
  title: string;
  minutes: number;
  part: number;
  /** 1 when the whole title fits in the day. */
  parts: number;
}

export interface PlannedDay {
  minutes: number;
  items: PlannedPart[];
}

/** A long title only starts late in a day when there is room for a sensible first sitting. */
const MIN_FIRST_PART = 30;

export function hasRuntime(title: PlannerTitle): title is PlannerTitle & { minutes: number } {
  return title.minutes !== null && Number.isFinite(title.minutes) && title.minutes > 0;
}

/**
 * Fill days in order. A title that fits in one day is never split: it moves to the next day instead.
 * A title longer than a day carries on over the following days.
 */
export function buildSchedule(titles: PlannerTitle[], hoursPerDay: number): PlannedDay[] {
  if (!isValidHours(hoursPerDay)) return [];
  const budget = Math.round(hoursPerDay * 60);
  const days: PlannedDay[] = [];
  let free = 0;

  for (const title of titles.filter(hasRuntime)) {
    const needed = title.minutes > budget ? MIN_FIRST_PART : title.minutes;
    if (free < needed) free = 0;

    const pieces: PlannedPart[] = [];
    let left = title.minutes;
    while (left > 0) {
      if (free === 0) {
        days.push({ minutes: 0, items: [] });
        free = budget;
      }
      const minutes = Math.min(left, free);
      const piece = { slug: title.slug, title: title.title, minutes, part: pieces.length + 1, parts: 1 };
      const day = days[days.length - 1];
      day.items.push(piece);
      day.minutes += minutes;
      pieces.push(piece);
      free -= minutes;
      left -= minutes;
    }
    for (const piece of pieces) piece.parts = pieces.length;
  }
  return days;
}

/* Text */

export function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

/** One line comparing the finish date with the film's release. */
export function doomsdayLine(finish: string, release: string, today: string): string {
  if (today >= release) return "Avengers: Doomsday is already in cinemas.";
  const gap = daysBetween(finish, release);
  const when = `Avengers: Doomsday reaches cinemas on ${formatDate(release)}`;
  if (gap > 0) return `Yes, you finish in time. ${when}, ${plural(gap, "day")} after you finish.`;
  if (gap === 0) return `Just about. ${when}, the same day you finish.`;
  return `No, not in time. ${when}, ${plural(-gap, "day")} before you finish.`;
}
