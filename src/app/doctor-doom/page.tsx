import type { Metadata } from "next";
import { DoomHero } from "@/components/doom/DoomHero";
import { DoomLegacy } from "@/components/doom/DoomLegacy";
import { DoomNext } from "@/components/doom/DoomNext";
import { DoomOrigin } from "@/components/doom/DoomOrigin";
import { DoomPowers } from "@/components/doom/DoomPowers";
import { DoomRivals } from "@/components/doom/DoomRivals";
import { DoomTheories } from "@/components/doom/DoomTheories";
import { DoomTrailers } from "@/components/doom/DoomTrailers";
import { DoomWho } from "@/components/doom/DoomWho";
import { PremiumNav } from "@/components/showcase/PremiumNav";
import { SiteFooter } from "@/components/showcase/SiteFooter";
import { TopBanner } from "@/components/showcase/TopBanner";
import { DoomsdayBar } from "@/components/site/DoomsdayCountdown";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Doctor Doom: Powers, Backstory and Theories",
  description:
    "He is coming. Who Doctor Doom is in Avengers: Doomsday, his powers, his comics backstory, the best fan theories, and a live countdown.",
  path: "/doctor-doom",
  image: "/images/share/doctor-doom.jpg",
});

export default function DoctorDoomPage() {
  return (
    <div className="premium-timeline relative">
      <DoomsdayBar />
      <TopBanner />
      <PremiumNav />
      <main className="doom">
        <DoomHero />
        <DoomWho />
        <DoomPowers />
        <DoomOrigin />
        <DoomTheories />
        <DoomTrailers />
        <DoomRivals />
        <DoomLegacy />
        <DoomNext />
      </main>
      <SiteFooter />
    </div>
  );
}
