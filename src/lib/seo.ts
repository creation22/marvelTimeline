import type { Metadata } from "next";
import { DEFAULT_SHARE_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

/** Longer titles are cut off in search results, so they go without the site name. */
export const MAX_TITLE_LENGTH = 65;

/** Per-page metadata with its own canonical (the root layout's "/" would be inherited otherwise). */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_SHARE_IMAGE,
}: {
  title: string;
  description: string;
  path: string;
  /** Local path such as /images/movies/iron-man.jpg. Without one the page shares the default picture. */
  image?: string;
}): Metadata {
  const withSiteName = `${title} | ${SITE_NAME}`;
  const skipSiteName = withSiteName.length > MAX_TITLE_LENGTH || title.startsWith(SITE_NAME);
  const fullTitle = skipSiteName ? title : withSiteName;
  const images = [image];
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: `${SITE_URL}${path}`, title: fullTitle, description, siteName: SITE_NAME, images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}

/** The page's place in the site, shown by Google above the title. Home comes first on its own. */
export function breadcrumbs(...trail: { name: string; path: string }[]): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: SITE_NAME, path: "" }, ...trail].map(({ name, path }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}

/** Titles in order, each linking to its own page. */
export function titleList(name: string, titles: { slug: string; title: string }[]): Record<string, unknown> {
  return {
    "@type": "ItemList",
    name,
    numberOfItems: titles.length,
    itemListElement: titles.map(({ slug, title }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: title,
      url: `${SITE_URL}/movies/${slug}`,
    })),
  };
}

/** JSON for a <script type="application/ld+json">, safe to inline in HTML. */
export function jsonLd(data: Record<string, unknown>): string {
  return JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
}
