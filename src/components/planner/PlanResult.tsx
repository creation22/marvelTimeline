"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { getDoomsdayRelease } from "@/lib/doomsday";
import { addDays, doomsdayLine, formatDate, localDate, plural, type PlannedDay } from "@/lib/planner";

const FIRST_DAYS = 14;

/** Same output as formatRuntime in lib/title-details, which would pull every title's story into the browser. */
function formatMinutes(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

export function PlanResult({
  days,
  leftOut,
  start,
  today,
}: {
  days: PlannedDay[];
  leftOut: number;
  /** Empty while prerendering, as is today. */
  start: string;
  today: string;
}) {
  const leftOutNote = leftOut > 0 && (
    <p className="text-[13px] text-[var(--pt-muted)]">
      {plural(leftOut, "title")} left out because we do not know the running time.
    </p>
  );

  if (days.length === 0) {
    return (
      <section className="pt-hard space-y-2 p-4 sm:p-6" aria-labelledby="planner-result">
        <h2 id="planner-result" className="font-display text-xl font-bold tracking-tight">
          {leftOut > 0 ? "Nothing we can plan yet" : "Nothing left to watch"}
        </h2>
        {leftOutNote || <p className="text-[13px]">You have ticked every title in this list. You are done.</p>}
      </section>
    );
  }

  const minutes = days.reduce((sum, day) => sum + day.minutes, 0);
  const finish = start && addDays(start, days.length - 1);

  return (
    <div className="min-w-0 space-y-8">
      <section className="space-y-4" aria-labelledby="planner-result">
        <h2 id="planner-result" className="font-display text-xl font-bold tracking-tight">
          Your plan
        </h2>
        <dl className="grid grid-cols-2 gap-3">
          <Stat label="You finish on" value={finish ? formatDate(finish) : "--"} wide />
          <Stat label="Time left" value={formatMinutes(minutes)} />
          <Stat label="Days" value={String(days.length)} />
        </dl>
        <p role="status" className="min-h-10 text-[13px] font-semibold leading-relaxed">
          {finish && doomsdayLine(finish, localDate(getDoomsdayRelease()), today)}
        </p>
        {leftOutNote}
      </section>
      <Schedule days={days} start={start} />
    </div>
  );
}

function Stat({ label, value, wide }: { label: string; value: string; wide?: boolean }) {
  return (
    <div className={wide ? "pt-stat col-span-full p-3 sm:p-4" : "pt-stat p-3 sm:p-4"}>
      <dt className="text-[12px] font-semibold text-white/75">{label}</dt>
      <dd
        className={`mt-1 font-display font-bold leading-tight tabular-nums text-[var(--pt-lime)] ${wide ? "text-2xl sm:text-4xl" : "text-xl sm:text-2xl"}`}
      >
        {value}
      </dd>
    </div>
  );
}

function Schedule({ days, start }: { days: PlannedDay[]; start: string }) {
  const [showAll, setShowAll] = useState(false);
  const firstNewDay = useRef<HTMLLIElement>(null);

  // The button goes away when pressed, so hand keyboard focus to the first day it revealed
  useEffect(() => {
    if (showAll) firstNewDay.current?.focus({ preventScroll: true });
  }, [showAll]);

  const visible = showAll ? days : days.slice(0, FIRST_DAYS);
  return (
    <section aria-labelledby="planner-days">
      <h2 id="planner-days" className="font-display text-xl font-bold tracking-tight">
        Day by day
      </h2>
      <p className="mt-1 text-[13px] leading-relaxed text-[var(--pt-muted)]">
        In timeline order. A title that fits in one day is never split. Longer ones carry on the next day.
      </p>
      <ol className="pt-hard mt-4 divide-y-2 divide-[var(--pt-ink)]/15">
        {visible.map((day, i) => (
          <li
            key={i}
            ref={i === FIRST_DAYS ? firstNewDay : undefined}
            tabIndex={i === FIRST_DAYS ? -1 : undefined}
            className="grid gap-x-4 px-3 py-2.5 sm:grid-cols-[190px_minmax(0,1fr)] sm:px-4"
          >
            <h3 className="flex flex-wrap items-baseline gap-x-2 text-[13px] font-bold sm:block sm:py-2">
              Day {i + 1}
              <span className="text-[12px] font-normal text-[var(--pt-muted)] sm:block">
                {start && formatDate(addDays(start, i), "short")}
                {day.items.length > 1 && ` · ${formatMinutes(day.minutes)}`}
              </span>
            </h3>
            <ul>
              {day.items.map((item) => (
                <li key={item.slug} className="flex items-center justify-between gap-3 text-[13px]">
                  <Link
                    href={`/movies/${item.slug}`}
                    className="flex min-h-9 min-w-0 flex-wrap items-center gap-x-2 py-1 underline-offset-2 hover:underline"
                  >
                    {item.title}
                    {item.parts > 1 && (
                      <span className="border border-[var(--pt-ink)] bg-[var(--pt-amber)] px-1.5 text-[12px] font-bold">
                        Part {item.part} of {item.parts}
                      </span>
                    )}
                  </Link>
                  <span className="shrink-0 tabular-nums text-[var(--pt-muted)]">{formatMinutes(item.minutes)}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      {days.length > visible.length && (
        <button type="button" onClick={() => setShowAll(true)} className="pt-hard-sm mt-4 min-h-11 px-4 text-[13px] font-bold hover:bg-[var(--pt-lime)]">
          Show the other {plural(days.length - visible.length, "day")}
        </button>
      )}
    </section>
  );
}
