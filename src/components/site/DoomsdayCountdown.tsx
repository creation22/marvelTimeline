"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { getDoomsdayRelease, getTimeLeft } from "@/lib/doomsday";

function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}
const getNow = () => Math.floor(Date.now() / 1000);
/** Pages are prerendered: show dashes until the browser knows the visitor's clock. */
const getServerNow = () => 0;

/** Two-digit days, hours, minutes and seconds left, or dashes before the browser clock is known. */
export function useDoomsdayUnits() {
  const now = useSyncExternalStore(subscribe, getNow, getServerNow);
  if (now === 0) return { released: false, units: ["--", "--", "--", "--"] };
  const left = getTimeLeft(now, getDoomsdayRelease().getTime());
  if (!left) return { released: true, units: [] };
  return {
    released: false,
    units: [left.days, left.hours, left.minutes, left.seconds].map((n) => String(n).padStart(2, "0")),
  };
}

const SHORT = ["d", "h", "m", "s"];

/** Slim strip at the very top of every page. */
export function DoomsdayBar() {
  const { released, units } = useDoomsdayUnits();
  return (
    <Link href="/doctor-doom" className="pt-doomsday-bar" aria-label="He is coming. Meet Doctor Doom and see the Avengers: Doomsday countdown">
      <span>{released ? "Doomsday is in cinemas now" : "He is coming"}</span>
      {!released && (
        <span className="flex gap-1 tabular-nums" aria-hidden>
          {units.map((u, i) => (
            <span key={SHORT[i]} className="pt-doomsday-unit">
              {u}
              {SHORT[i]}
            </span>
          ))}
        </span>
      )}
      <span className="hidden underline underline-offset-2 sm:inline">Meet Doctor Doom</span>
    </Link>
  );
}
