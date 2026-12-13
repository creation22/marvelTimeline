/**
 * Avengers: Doomsday opens on different days. Countries are told apart by browser time zone.
 * Anywhere not listed gets the US date, 18 December 2026.
 */
const OPENING_DAY: Record<string, number> = {
  "Europe/London": 16,
  "Europe/Belfast": 16,
  "Europe/Paris": 16,
  "Europe/Berlin": 16,
  "Europe/Busingen": 16,
  "Europe/Rome": 16,
  "Asia/Shanghai": 16,
  "Asia/Urumqi": 16,
  "Asia/Seoul": 16,
  "Asia/Dubai": 16,
  "Asia/Kolkata": 17,
  "Asia/Calcutta": 17,
  "Pacific/Auckland": 17,
};

/** Midnight, visitor's local time, on their release day. Browser only. */
export function getDoomsdayRelease(): Date {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  const day = zone.startsWith("Australia/") ? 17 : (OPENING_DAY[zone] ?? 18);
  return new Date(2026, 11, day);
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
