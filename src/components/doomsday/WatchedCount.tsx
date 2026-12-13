"use client";

import { useWatched } from "@/components/site/WatchedButton";

export function WatchedCount({ slugs }: { slugs: string[] }) {
  const watched = useWatched();
  const done = slugs.filter((slug) => watched[slug]).length;
  return (
    <p className="text-[13px] font-bold" aria-live="polite">
      {done} of {slugs.length} watched
    </p>
  );
}
