"use client";

import { useSyncExternalStore } from "react";
import { useWatched } from "@/components/site/WatchedButton";
import { buildSchedule, hasRuntime, localDate, titlesInScope, type PlannerTitle } from "@/lib/planner";
import { PlannerForm } from "./PlannerForm";
import { PlanResult } from "./PlanResult";
import { getServerSettings, getSettings, subscribeSettings } from "./settings-store";

/** Keeps "today" right when the page is left open past midnight. */
function subscribeToday(onChange: () => void) {
  const id = window.setInterval(onChange, 60_000);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.clearInterval(id);
    document.removeEventListener("visibilitychange", onChange);
  };
}
const getToday = () => localDate(new Date());
/** The page is prerendered: no dates until the browser knows the visitor's day. */
const getServerToday = () => "";

export function Planner({ titles }: { titles: PlannerTitle[] }) {
  const settings = useSyncExternalStore(subscribeSettings, getSettings, getServerSettings);
  const today = useSyncExternalStore(subscribeToday, getToday, getServerToday);
  const watched = useWatched();

  const inScope = titlesInScope(titles, settings.scope);
  const unwatched = inScope.filter((t) => !watched[t.slug]);
  const chosen = settings.skipWatched ? unwatched : inScope;
  // A saved date that has gone by becomes today
  const start = settings.start && settings.start > today ? settings.start : today;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[340px_minmax(0,1fr)]">
      <PlannerForm
        settings={settings}
        today={today}
        start={start}
        watchedCount={inScope.length - unwatched.length}
      />
      <PlanResult
        days={buildSchedule(chosen, settings.hours)}
        leftOut={chosen.filter((t) => !hasRuntime(t)).length}
        start={start}
        today={today}
      />
    </div>
  );
}
