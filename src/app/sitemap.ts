import type { MetadataRoute } from "next";
import { WATCH_GUIDES } from "@/data/watch-guides";
import { getAllCharacters, getTimelineItems } from "@/lib/data";
import { characterHero, moviePoster } from "@/lib/images";
import { SITE_URL } from "@/lib/site";

/**
 * The day each part of the site last changed in a way readers would notice. Update the date when you
 * change the content. Do not use the build date: Google ignores these dates once they prove wrong.
 *
 * A new page needs a line here. Titles, characters and guides are added on their own.
 */
const UPDATED = {
  "": "2026-12-19",
  "/doctor-doom": "2026-12-13",
  "/characters": "2026-12-15",
  "/guides": "2026-12-13",
  "/infinity-stones": "2026-12-13",
  "/events": "2026-12-13",
  "/fan-theories": "2026-12-15",
  "/fan-theories/send": "2026-12-19",
  "/planner": "2026-12-13",
  "/quiz": "2026-12-13",
  "/trivia": "2026-12-19",
  "/comics": "2026-12-13",
  "/shop": "2026-12-13",
  "/supporters": "2026-12-15",
  "/raffle": "2026-12-17",
  "/movies": "2026-12-13",
};

/** There is no /movies page, only the title pages under it. */
const { "/movies": MOVIES_UPDATED, ...PAGES } = UPDATED;

const SHARE_IMAGES: Record<string, string> = { "/doctor-doom": "/images/share/doctor-doom.jpg" };

/** Google ignores priority and changeFrequency, so they are left out. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Object.entries(PAGES).map(([path, lastModified]) => ({
      url: `${SITE_URL}${path}`,
      lastModified,
      ...(SHARE_IMAGES[path] && { images: [`${SITE_URL}${SHARE_IMAGES[path]}`] }),
    })),
    ...WATCH_GUIDES.map(({ slug }) => ({ url: `${SITE_URL}/guides/${slug}`, lastModified: UPDATED["/guides"] })),
    ...getTimelineItems().map(({ slug }) => ({
      url: `${SITE_URL}/movies/${slug}`,
      lastModified: MOVIES_UPDATED,
      images: [`${SITE_URL}${moviePoster(slug)}`],
    })),
    ...getAllCharacters().map(({ slug }) => ({
      url: `${SITE_URL}/characters/${slug}`,
      lastModified: UPDATED["/characters"],
      images: [`${SITE_URL}${characterHero(slug)}`],
    })),
  ];
}
