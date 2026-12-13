import { INFINITY_SAGA_DETAILS } from "@/data/title-details/infinity-saga";
import { MULTIVERSE_SAGA_DETAILS } from "@/data/title-details/multiverse-saga";
import type { TitleDetails } from "@/data/title-details/types";

/** Verified facts for a title. Prefer these over the catalog, whose series runtimes are placeholders. */
export function getTitleDetails(slug: string): TitleDetails | undefined {
  return INFINITY_SAGA_DETAILS[slug] ?? MULTIVERSE_SAGA_DETAILS[slug];
}

export function formatRuntime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}
