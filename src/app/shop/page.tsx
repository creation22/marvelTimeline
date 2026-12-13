import type { Metadata } from "next";
import { MarvelShop, ShopStoreSwitch } from "@/components/showcase/MarvelShop";
import { PremiumNav } from "@/components/showcase/PremiumNav";
import { SiteFooter } from "@/components/showcase/SiteFooter";
import { SponsorRow, SponsorSidebarLayout } from "@/components/showcase/SponsorSection";
import { TopBanner } from "@/components/showcase/TopBanner";
import { DoomsdayBar } from "@/components/site/DoomsdayCountdown";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Marvel Shop: Comics, LEGO, Figures and Merch",
  description:
    "Marvel comics, omnibus editions, LEGO, Marvel Legends, Funko Pop, films, games, clothing and gifts in one place. Filter by hero, type and price.",
  path: "/shop",
});

export default function ShopPage() {
  return (
    <div className="premium-timeline relative overflow-x-clip">
      <JsonLd data={breadcrumbs({ name: "Shop", path: "/shop" })} />
      <DoomsdayBar />
      <TopBanner />
      <PremiumNav />

      <main>
        <div className="mx-auto max-w-6xl px-3 pt-5 sm:px-4 sm:pt-7 md:px-6">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div>
              <h1 className="font-display text-[clamp(1.9rem,7vw,3.25rem)] font-bold leading-none tracking-[-0.03em]">
                Marvel Shop
              </h1>
              <p className="mt-2 max-w-xl text-[12px] leading-relaxed text-[var(--pt-muted)] sm:text-[13px]">
                MCU comics, LEGO, figures, films, clothes and more. Everything opens on Amazon,
                with today&apos;s price and stock.
              </p>
            </div>
            <ShopStoreSwitch />
          </div>
        </div>

        <SponsorSidebarLayout placement="shop">
          <div className="mx-auto max-w-6xl px-3 pb-20 sm:px-4 md:px-6">
            <MarvelShop />

            {/* Below the products on smaller screens, so the shop stays at the top */}
            <SponsorRow placement="shop" className="mt-10" />
          </div>
        </SponsorSidebarLayout>
      </main>
      <SiteFooter />
    </div>
  );
}
