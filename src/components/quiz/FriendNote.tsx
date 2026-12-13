"use client";

import { useSearchParams } from "next/navigation";
import { QUIZ_HEROES } from "@/data/quiz";

/** Shown when the quiz is opened from a shared link such as /quiz?r=thor. Unknown values show nothing. */
export function FriendNote() {
  const slug = useSearchParams().get("r");
  const hero = QUIZ_HEROES.find((h) => h.slug === slug);
  if (!hero) return null;

  return (
    <p className="mb-5 max-w-3xl border-2 border-[var(--pt-ink)] bg-[var(--pt-amber)] px-3 py-2.5 text-[13px] leading-relaxed sm:px-4 sm:text-sm">
      Your friend got <strong>{hero.name}</strong>. Who will you get?
    </p>
  );
}
