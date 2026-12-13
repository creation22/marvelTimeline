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
const LONG = ["Days", "Hours", "Minutes", "Seconds"];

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

/** Large version for the /doomsday page. */
export function DoomsdayCountdown() {
  const { released, units } = useDoomsdayUnits();
  if (released) {
    return <p className="font-display text-3xl font-bold tracking-tight sm:text-5xl">In cinemas now</p>;
  }
  return (
    <div className="grid max-w-xl grid-cols-4 gap-2 sm:gap-3" role="timer" aria-label="Time left until Avengers: Doomsday">
      {units.map((u, i) => (
        <div key={LONG[i]} className="pt-stat px-2 py-3 text-center sm:py-4">
          <p className="font-display text-3xl font-bold leading-none tabular-nums text-[var(--pt-lime)] sm:text-5xl">{u}</p>
          <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-white/75 sm:text-[11px]">{LONG[i]}</p>
        </div>
      ))}
    </div>
  );
}
