import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/** Per-page metadata with its own canonical (the root layout's "/" would be inherited otherwise). */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  /** Local path such as /images/movies/iron-man.jpg */
  image?: string;
}): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  const images = image ? [image] : undefined;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: `${SITE_URL}${path}`, title: fullTitle, description, siteName: SITE_NAME, images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}

/** JSON for a <script type="application/ld+json">, safe to inline in HTML. */
export function jsonLd(data: Record<string, unknown>): string {
  return JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
}
