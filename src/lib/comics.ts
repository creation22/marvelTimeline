import { amazonRel, amazonSearchUrl, type AmazonStore } from "@/lib/amazon";

export interface ComicReadLink {
  platform: string;
  url: string;
  rel: string;
  primary?: boolean;
}

/** Replaced Marvel Unlimited, which closed on 7 December 2026. */
export const MARVEL_COMICS_APP_URL = "https://marvelcomicsapp.com/";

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
      platform: "Marvel Comics app",
      url: MARVEL_COMICS_APP_URL,
      rel: "noopener noreferrer",
    },
    {
      platform: "Amazon",
      url: amazonSearchUrl(store, `${comic.searchQuery} Marvel comic`),
      rel: amazonRel(store),
    },
  ];
}
