import type { REDDIT_WATCH_ORDER_SLUGS } from "@/data/watch-order";

type CatalogSlug = (typeof REDDIT_WATCH_ORDER_SLUGS)[number];

/** Titles that are not out yet. Change this line to [] once Avengers: Doomsday has opened (18 December 2026). */
const UNRELEASED: readonly string[] = ["avengers-doomsday"] satisfies CatalogSlug[];

/** False for a title nobody can watch yet: no watched tick, no plot, no credit scenes, not in guides or plans. */
export function isReleased(slug: string): boolean {
  return !UNRELEASED.includes(slug);
}
