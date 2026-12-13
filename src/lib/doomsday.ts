/** Avengers: Doomsday release. India and Australia open a day before the rest of the world. */
const WORLDWIDE = { year: 2026, month: 12, day: 18 };
const EARLY = { year: 2026, month: 12, day: 17 };

function opensEarly(timeZone: string): boolean {
  return timeZone === "Asia/Kolkata" || timeZone === "Asia/Calcutta" || timeZone.startsWith("Australia/");
}

/** Midnight, visitor's local time, on their release day. Browser only. */
export function getDoomsdayRelease(): Date {
  const d = opensEarly(Intl.DateTimeFormat().resolvedOptions().timeZone ?? "") ? EARLY : WORLDWIDE;
  return new Date(d.year, d.month - 1, d.day);
}

export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/** Time left, or null once the film is out. */
export function getTimeLeft(nowSeconds: number, releaseMs: number): TimeLeft | null {
  const left = Math.floor(releaseMs / 1000) - nowSeconds;
  if (left <= 0) return null;
  return {
    days: Math.floor(left / 86400),
    hours: Math.floor((left % 86400) / 3600),
    minutes: Math.floor((left % 3600) / 60),
    seconds: left % 60,
  };
}
