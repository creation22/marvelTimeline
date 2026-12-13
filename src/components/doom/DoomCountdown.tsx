"use client";

import { useDoomsdayUnits } from "@/components/site/DoomsdayCountdown";

const LABELS = ["Days", "Hours", "Minutes", "Seconds"];

/** The hero clock: red numbers in a red box. Sized from its own column (cqw). */
export function DoomCountdown() {
  const { released, units } = useDoomsdayUnits();
  return (
    <div className="@container">
      <div className="border-[3px] border-[var(--doom-red)] bg-[#1d0306] text-[var(--doom-red)] sm:border-4">
        {released ? (
          <p className="px-4 py-5 font-display text-[min(11cqw,14svh)] font-bold leading-none tracking-[-0.04em]">
            In cinemas now
          </p>
        ) : (
          <div
            className="grid grid-cols-4 divide-x-2 divide-[var(--doom-red)]"
            role="timer"
            aria-label="Time left until Avengers: Doomsday"
          >
            {units.map((unit, i) => (
              <div key={LABELS[i]} className="py-3 text-center sm:py-4">
                <p className="font-display text-[min(17cqw,13svh)] font-bold leading-[0.8] tracking-[-0.05em] tabular-nums">
                  {unit}
                </p>
                <p className="mt-2.5 text-xs font-bold text-[#ffb3b8] sm:text-sm">{LABELS[i]}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
