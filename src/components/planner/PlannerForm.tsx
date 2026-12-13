"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  MAX_DATE,
  MAX_HOURS,
  MIN_HOURS,
  isValidDate,
  isValidHours,
  plural,
  type PlannerSettings,
  type Scope,
} from "@/lib/planner";
import { updateSettings } from "./settings-store";

const SCOPE_LABELS: { scope: Scope; label: string }[] = [
  { scope: "all", label: "Everything released" },
  { scope: "infinity", label: "Infinity Saga" },
  { scope: "multiverse", label: "Multiverse Saga" },
  { scope: "films", label: "Films only" },
];
const PRESET_HOURS = [1, 2, 3, 5, 8];

const LABEL = "mb-2 block text-[13px] font-bold";
const FIELD =
  "min-h-11 border-2 border-[var(--pt-ink)] bg-white px-3 text-base tabular-nums aria-invalid:border-[var(--pt-red)]";
const ERROR = "mt-2 text-[12px] font-semibold text-[var(--pt-red)]";

export function PlannerForm({
  settings,
  today,
  start,
  watchedCount,
}: {
  settings: PlannerSettings;
  today: string;
  start: string;
  watchedCount: number;
}) {
  return (
    <section className="pt-hard space-y-6 p-4 sm:p-5" aria-labelledby="planner-choices">
      <h2 id="planner-choices" className="font-display text-xl font-bold tracking-tight">
        Your choices
      </h2>

      <fieldset>
        <legend className={LABEL}>What to watch</legend>
        <div className="space-y-1">
          {SCOPE_LABELS.map(({ scope, label }) => (
            <label key={scope} className="flex min-h-9 cursor-pointer items-center gap-2.5 text-[13px]">
              <input
                type="radio"
                name="planner-scope"
                checked={settings.scope === scope}
                onChange={() => updateSettings({ scope })}
                className="h-4 w-4 shrink-0 accent-[var(--pt-ink)]"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <HoursField hours={settings.hours} />
      <StartField start={start} today={today} />

      <label className="flex min-h-9 cursor-pointer items-center gap-2.5 text-[13px]">
        <input
          type="checkbox"
          checked={settings.skipWatched}
          onChange={(e) => updateSettings({ skipWatched: e.target.checked })}
          className="h-4 w-4 shrink-0 accent-[var(--pt-ink)]"
        />
        <span>Skip what I have watched ({plural(watchedCount, "title")} ticked)</span>
      </label>
    </section>
  );
}

/** Half-typed or wrong values stay in the box with a message; the plan keeps the last good one. */
function HoursField({ hours }: { hours: number }) {
  const [draft, setDraft] = useState<string | null>(null);
  const invalid = draft !== null && !isValidHours(parseFloat(draft));

  return (
    <fieldset>
      <legend className={LABEL}>Time per day</legend>
      <div className="flex flex-wrap gap-2">
        {PRESET_HOURS.map((preset) => (
          <button
            key={preset}
            type="button"
            aria-pressed={hours === preset}
            aria-label={plural(preset, "hour")}
            onClick={() => {
              setDraft(null);
              updateSettings({ hours: preset });
            }}
            className={cn(
              "min-h-11 min-w-11 border-2 border-[var(--pt-ink)] px-2 text-[13px] font-bold",
              hours === preset ? "bg-[var(--pt-lime)]" : "bg-white hover:bg-[var(--pt-lime)]/40"
            )}
          >
            {preset}h
          </button>
        ))}
      </div>
      <label className="mt-3 flex items-center gap-2.5 text-[13px]">
        Or type hours
        <input
          type="number"
          inputMode="decimal"
          min={MIN_HOURS}
          max={MAX_HOURS}
          step={0.5}
          value={draft ?? String(hours)}
          onChange={(e) => {
            setDraft(e.target.value);
            const value = parseFloat(e.target.value);
            if (isValidHours(value)) updateSettings({ hours: value });
          }}
          onBlur={() => !invalid && setDraft(null)}
          aria-invalid={invalid}
          aria-describedby={invalid ? "planner-hours-error" : undefined}
          className={cn(FIELD, "w-24")}
        />
      </label>
      {invalid && (
        <p id="planner-hours-error" role="alert" className={ERROR}>
          Type a number from {MIN_HOURS} to {MAX_HOURS}. The plan still uses {plural(hours, "hour")}.
        </p>
      )}
    </fieldset>
  );
}

function StartField({ start, today }: { start: string; today: string }) {
  const [draft, setDraft] = useState<string | null>(null);
  const isGood = (value: string) => isValidDate(value) && value >= today;
  const invalid = draft !== null && !isGood(draft);

  return (
    <div>
      <label htmlFor="planner-start" className={LABEL}>
        Start date
      </label>
      <input
        id="planner-start"
        type="date"
        min={today || undefined}
        max={MAX_DATE}
        value={draft ?? start}
        onChange={(e) => {
          const value = e.target.value;
          setDraft(value);
          if (isGood(value)) updateSettings({ start: value === today ? null : value });
        }}
        onBlur={() => !invalid && setDraft(null)}
        aria-invalid={invalid}
        aria-describedby={invalid ? "planner-start-error" : undefined}
        className={cn(FIELD, "w-full")}
      />
      {invalid && (
        <p id="planner-start-error" role="alert" className={ERROR}>
          Pick today or a later date. The plan still uses the last good date.
        </p>
      )}
    </div>
  );
}
