import type { Metadata } from "next";
import { AnimatedTimelineShowcase } from "@/components/showcase/AnimatedTimeline";
import { JsonLd } from "@/components/site/JsonLd";
import { getTimelineCharacterNames, getTimelineItems } from "@/lib/data";
import { pageMetadata, titleList } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const items = getTimelineItems();

export const metadata: Metadata = pageMetadata({
  title: `${SITE_NAME}: MCU Movies and Shows in Order`,
  description: `Watch the MCU in chronological order: ${items.length} movies, series and specials from ${items[0].title} to ${items[items.length - 1].title}. Tick off what you have seen.`,
  path: "/",
});

export default function Home() {
  return (
    <>
      {/* Tells Google the name to show for the site in results */}
      <JsonLd data={{ "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` }} />
      <JsonLd data={titleList("MCU movies and shows in timeline order", items)} />
      <AnimatedTimelineShowcase items={items} characterNames={getTimelineCharacterNames(items)} />
    </>
  );
}
