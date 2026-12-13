"use client";

import { useSyncExternalStore } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  getWatchedServerSnapshot,
  getWatchedSnapshot,
  subscribeWatched,
  toggleWatched,
} from "@/lib/watch-progress";

/** Watched titles, shared with the timeline ticks (saved in this browser only). */
export function useWatched() {
  return useSyncExternalStore(subscribeWatched, getWatchedSnapshot, getWatchedServerSnapshot);
}

export function WatchedButton({ slug, title, className }: { slug: string; title: string; className?: string }) {
  const on = Boolean(useWatched()[slug]);
  return (
    <button
      type="button"
      onClick={() => toggleWatched(slug)}
      aria-pressed={on}
      aria-label={`Mark ${title} as watched`}
      className={cn(
        "inline-flex min-h-9 items-center gap-1.5 border-2 border-[var(--pt-ink)] px-3 text-[11px] font-bold uppercase tracking-wider",
        on ? "bg-[var(--pt-lime)]" : "bg-white hover:bg-[var(--pt-lime)]/40",
        className
      )}
    >
      <Check className={cn("h-3.5 w-3.5", !on && "opacity-30")} strokeWidth={3} aria-hidden />
      {on ? "Watched" : "Mark watched"}
    </button>
  );
}
