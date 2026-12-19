import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // The theory inbox is only for us, and has noindex too
    rules: { userAgent: "*", allow: "/", disallow: ["/fan-theories/inbox"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
