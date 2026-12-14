"use client";

import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import { cn } from "@/lib/utils";

/** Kept between pages, so moving around the site doesn't ask again or blink. */
let known: number | null = null;

/** Small "12,345 visitors" label. Draws nothing until there is a real number. */
export function VisitorCount({ className }: { className?: string }) {
  const [visitors, setVisitors] = useState(known);

  useEffect(() => {
    if (known !== null) return;
    let gone = false;
    fetch("/api/visitors")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (typeof data?.visitors !== "number") return;
        known = data.visitors;
        if (!gone) setVisitors(known);
      })
      .catch(() => {});
    return () => {
      gone = true;
    };
  }, []);

  if (visitors === null) return null;
  return (
    <p
      className={cn(
        "pointer-events-none flex items-center gap-1.5 border-2 border-[var(--pt-ink)] bg-white px-2 py-1 text-[10px] font-bold tracking-wide shadow-[3px_3px_0_var(--pt-ink)] sm:px-2.5 sm:text-[11px]",
        className
      )}
    >
      <Users className="h-3 w-3 shrink-0 text-[var(--pt-red)]" strokeWidth={2.75} aria-hidden />
      {visitors.toLocaleString("en-US")} {visitors === 1 ? "visitor" : "visitors"}
    </p>
  );
}
