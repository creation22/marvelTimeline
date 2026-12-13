import { amazonRel, amazonSearchUrl, type AmazonStore } from "@/lib/amazon";

export interface ComicReadLink {
  platform: string;
  url: string;
  rel: string;
  primary?: boolean;
}

export const MARVEL_UNLIMITED_URL = "https://www.marvel.com/unlimited";

/** Marvel.com site search (SPA — opens search results in browser) */
export function marvelComSearchUrl(query: string): string {
  return `https://www.marvel.com/search?search=${encodeURIComponent(query)}`;
}

export function getComicReadLinks(
  comic: { searchQuery: string; marvelUrl?: string },
  store: AmazonStore
): ComicReadLink[] {
  const marvelSeriesUrl = comic.marvelUrl ?? marvelComSearchUrl(comic.searchQuery);

  return [
    {
      platform: "Marvel.com",
      url: marvelSeriesUrl,
      rel: "noopener noreferrer",
      primary: true,
    },
    {
      platform: "Marvel Unlimited",
      url: MARVEL_UNLIMITED_URL,
      rel: "noopener noreferrer",
    },
    {
      platform: "Amazon",
      url: amazonSearchUrl(store, `${comic.searchQuery} Marvel comic`),
      rel: amazonRel(store),
    },
  ];
}
