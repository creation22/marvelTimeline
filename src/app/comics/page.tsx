import type { Metadata } from "next";
import { ComicsHub } from "@/components/showcase/ComicsHub";
import { getComicReadingOrders } from "@/data/comic-reading-orders";
import { pageMetadata } from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "MCU Comics: Reading Orders",
  description: `Curated Marvel comic reading orders with official Marvel links, a companion to ${SITE_NAME}.`,
  path: "/comics",
});

export default function ComicsPage() {
  const orders = getComicReadingOrders();
  return <ComicsHub orders={orders} />;
}
