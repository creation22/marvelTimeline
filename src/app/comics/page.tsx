import type { Metadata } from "next";
import { ComicsHub } from "@/components/showcase/ComicsHub";
import { getComicReadingOrders } from "@/data/comic-reading-orders";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = `MCU Comics — Reading Orders | ${SITE_NAME}`;
const DESCRIPTION = `Curated Marvel comic reading orders with official Marvel Unlimited links — companion to ${SITE_NAME}.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // Own canonical; otherwise the root layout's "/" is inherited (duplicate of home)
  alternates: { canonical: "/comics" },
  openGraph: { type: "website", url: `${SITE_URL}/comics`, title: TITLE, description: DESCRIPTION, siteName: SITE_NAME },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function ComicsPage() {
  const orders = getComicReadingOrders();
  return <ComicsHub orders={orders} />;
}
