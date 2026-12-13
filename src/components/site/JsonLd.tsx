import { jsonLd } from "@/lib/seo";

/** schema.org data for search engines. Nothing is shown on the page. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />;
}
