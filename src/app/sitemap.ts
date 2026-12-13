import type { MetadataRoute } from "next";
import { WATCH_GUIDES } from "@/data/watch-guides";
import { getAllCharacters, getTimelineItems } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/doctor-doom`, changeFrequency: "daily", priority: 0.95 },
    { url: `${SITE_URL}/doomsday`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/characters`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/guides`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/infinity-stones`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/events`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/planner`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/quiz`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/comics`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/shop`, changeFrequency: "weekly", priority: 0.8 },
    ...WATCH_GUIDES.map((g) => ({
      url: `${SITE_URL}/guides/${g.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...getTimelineItems().map((t) => ({
      url: `${SITE_URL}/movies/${t.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...getAllCharacters().map((c) => ({
      url: `${SITE_URL}/characters/${c.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
