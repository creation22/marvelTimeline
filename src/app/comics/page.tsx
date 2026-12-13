import type { Metadata } from "next";
import { ComicsHub } from "@/components/showcase/ComicsHub";
import { JsonLd } from "@/components/site/JsonLd";
import { getComicReadingOrders } from "@/data/comic-reading-orders";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Marvel Comics Reading Order for MCU Fans",
  description:
    "Which Marvel comics to read if you like the MCU. Reading orders for the Infinity Saga, Spider-Man, X-Men, the Fantastic Four and more, with official links.",
  path: "/comics",
});

export default function ComicsPage() {
  const orders = getComicReadingOrders();
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Comics", path: "/comics" })} />
      <ComicsHub orders={orders} />
    </>
  );
}
