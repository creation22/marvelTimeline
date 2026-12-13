import type { ReactNode } from "react";
import { PremiumNav } from "@/components/showcase/PremiumNav";
import { SiteFooter } from "@/components/showcase/SiteFooter";
import { TopBanner } from "@/components/showcase/TopBanner";
import { DoomsdayBar } from "./DoomsdayCountdown";

/** Frame shared by every content page: countdown, banner, nav, centred column, footer. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="premium-timeline relative">
      <DoomsdayBar />
      <TopBanner />
      <PremiumNav />
      <main className="mx-auto max-w-6xl px-3 pb-24 pt-6 sm:px-4 sm:pt-8 md:px-6">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function PageIntro({ eyebrow, title, children }: { eyebrow?: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="mb-6 sm:mb-8">
      {eyebrow && (
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--pt-muted)]">{eyebrow}</p>
      )}
      <h1 className="font-display text-[clamp(2rem,8vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-balance [overflow-wrap:anywhere]">
        {title}
      </h1>
      {children && (
        <div className="mt-3 max-w-2xl text-[13px] leading-relaxed text-[var(--pt-muted)] sm:text-sm">{children}</div>
      )}
    </section>
  );
}
