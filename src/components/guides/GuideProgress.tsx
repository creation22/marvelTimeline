"use client";

import { useWatched } from "@/components/site/WatchedButton";

export function GuideProgress({ slugs }: { slugs: string[] }) {
  const watched = useWatched();
  const done = slugs.filter((slug) => watched[slug]).length;
  return (
    <span className="tabular-nums">
      {done} of {slugs.length} watched
    </span>
  );
}
