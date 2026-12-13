"use client";

import { useWatched } from "@/components/site/WatchedButton";

export function AppearanceProgress({ slugs }: { slugs: string[] }) {
  const watched = useWatched();
  const count = slugs.filter((slug) => watched[slug]).length;
  return (
    <p className="text-sm font-bold tabular-nums" role="status">
      {count} of {slugs.length} watched
    </p>
  );
}
