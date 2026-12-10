import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/characters`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/comics`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
