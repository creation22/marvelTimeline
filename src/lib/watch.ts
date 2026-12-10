export interface WatchLink {
  platform: string;
  url: string;
  primary?: boolean;
}

/**
 * One Disney+ search URL works in both regions:
 * - US / most countries → stays on disneyplus.com search for that title
 * - India → Disney+ redirects to JioHotstar and keeps ?q= so the title is searched
 *
 * Old /movies/.../ID deep links break in India (redirect to Hotstar home with no title).
 */
function disneyPlusSearchUrl(title: string): string {
  return `https://www.disneyplus.com/browse/search?q=${encodeURIComponent(title)}`;
}

/**
 * Watch links for a title. Takes the title itself rather than a slug, so client
 * components don't import the whole catalog into the browser bundle to look it up.
 */
export function getWatchLinks(title: string): WatchLink[] {
  if (!title) return [];
  return [
    {
      platform: "Disney+",
      url: disneyPlusSearchUrl(title),
      primary: true,
    },
  ];
}

export function getPrimaryWatchLink(title: string): WatchLink | null {
  const links = getWatchLinks(title);
  return links.find((l) => l.primary) ?? links[0] ?? null;
}
