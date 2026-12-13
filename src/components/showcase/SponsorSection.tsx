import { SPONSOR_SLOTS, type Sponsor, type SponsorPlacement } from "@/data/sponsors";
import { sponsorEnquiryHref, sponsorHref } from "@/lib/sponsors";
import { cn } from "@/lib/utils";

const CARD =
  "group flex h-full items-center gap-3 border-2 border-[var(--pt-ink)] p-3 text-[var(--pt-ink)] transition-[transform,box-shadow,background-color] duration-150 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[var(--pt-blue)] sm:p-4";
/** Sidebar cards are narrow, so the logo sits above the text */
const SIDE_CARD = "h-auto flex-col items-start gap-2 p-3 sm:p-3";
const SIDE_TILE = "h-10 w-10 text-lg sm:h-10 sm:w-10";
const TILE =
  "flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden border-2 border-[var(--pt-ink)] font-display text-xl font-bold sm:h-14 sm:w-14";
const ACTION = "mt-1.5 block text-[11px] font-bold text-[var(--pt-ink)] group-hover:underline";

function SponsorCard({
  sponsor,
  placement,
  side,
}: {
  sponsor: Sponsor;
  placement: SponsorPlacement;
  side: boolean;
}) {
  return (
    <a
      href={sponsorHref(sponsor.url, placement)}
      target="_blank"
      rel="noopener sponsored"
      className={cn(
        CARD,
        "bg-white shadow-[3px_3px_0_var(--pt-ink)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_var(--pt-ink)]",
        side && SIDE_CARD
      )}
    >
      <span className={cn(TILE, "bg-[var(--pt-bg)]", side && SIDE_TILE)} aria-hidden>
        {sponsor.logo ? (
          // eslint-disable-next-line @next/next/no-img-element -- small local logo; may be an SVG, which next/image rejects
          <img
            src={sponsor.logo}
            alt=""
            width={56}
            height={56}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain"
          />
        ) : (
          sponsor.name.charAt(0).toUpperCase()
        )}
      </span>
      <span className={cn("min-w-0 flex-1", side && "w-full")}>
        <span className="block truncate font-display text-[15px] font-bold leading-tight sm:text-base">
          {sponsor.name}
        </span>
        <span className="mt-1 line-clamp-2 text-[12px] leading-snug text-[var(--pt-muted)]">
          {sponsor.tagline}
        </span>
        <span className={ACTION}>
          {sponsor.cta ?? "Visit site"} <span aria-hidden>↗</span>
        </span>
      </span>
    </a>
  );
}

function OpenSlot({
  placement,
  slot,
  side,
}: {
  placement: SponsorPlacement;
  slot: number;
  side: boolean;
}) {
  return (
    <a
      href={sponsorEnquiryHref(placement, slot)}
      className={cn(
        CARD,
        "border-dashed bg-[var(--pt-bg)] hover:bg-[var(--pt-lime)]",
        side && SIDE_CARD
      )}
    >
      <span className={cn(TILE, "border-dashed bg-white", side && SIDE_TILE)} aria-hidden>
        +
      </span>
      <span className={cn("min-w-0 flex-1", side && "w-full")}>
        <span className="block font-display text-[15px] font-bold leading-tight sm:text-base">
          Your brand here
        </span>
        <span className="mt-1 block text-[12px] leading-snug text-[var(--pt-muted)]">
          Slot {slot} is open
        </span>
        <span className={ACTION}>Email to book</span>
      </span>
    </a>
  );
}

/**
 * Sponsor cards as a row, for screens too narrow for the sidebar (below 1280px).
 * Wider screens get the same slots from SponsorSidebarLayout.
 * Slots are managed in src/data/sponsors.ts.
 */
export function SponsorRow({
  placement,
  className,
}: {
  placement: SponsorPlacement;
  className?: string;
}) {
  const slots = SPONSOR_SLOTS[placement];
  if (slots.length === 0) return null;
  const firstOpen = slots.indexOf(null);
  const onPhones = slots.filter(Boolean).length + (firstOpen === -1 ? 0 : 1);
  const headingId = `sponsors-${placement}-row`;

  return (
    <section aria-labelledby={headingId} className={cn("xl:hidden", className)}>
      <div className="mb-2.5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h2 id={headingId} className="font-display text-lg font-bold tracking-tight md:text-xl">
          Sponsors
        </h2>
        <p className="text-[11px] text-[var(--pt-muted)] sm:text-[12px]">
          Paid placements that keep this site free
        </p>
      </div>
      {/* Phones: one swipeable row, so booked slots never push the page down. Padding leaves room for the card shadow. */}
      <ul className="flex snap-x gap-3 overflow-x-auto pb-1.5 pr-1.5 md:grid md:grid-cols-3 md:overflow-visible md:p-0">
        {slots.map((sponsor, i) => (
          // Phones show only the first open slot. Booked slots always show. A lone card fills the row.
          <li
            key={i}
            className={cn(
              "min-w-0 shrink-0 snap-start md:w-auto",
              onPhones > 1 ? "w-[84%]" : "w-full",
              !sponsor && i !== firstOpen && "hidden md:block"
            )}
          >
            {sponsor ? (
              <SponsorCard sponsor={sponsor} placement={placement} side={false} />
            ) : (
              <OpenSlot placement={placement} slot={i + 1} side={false} />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * Page body with sponsors in a left sidebar that stays in view while scrolling.
 * Left side, because the timeline's character rail uses the right.
 * Below 1280px there is no room, so only the page body renders; use SponsorRow there.
 */
export function SponsorSidebarLayout({
  placement,
  children,
}: {
  placement: SponsorPlacement;
  children: React.ReactNode;
}) {
  const slots = SPONSOR_SLOTS[placement];
  if (slots.length === 0) return <>{children}</>;
  const headingId = `sponsors-${placement}-side`;

  return (
    <div className="mx-auto xl:grid xl:max-w-[84rem] xl:grid-cols-[184px_minmax(0,1fr)]">
      <aside aria-labelledby={headingId} className="relative z-10 hidden pl-6 pt-8 xl:block">
        <div className="sticky top-20">
          <h2 id={headingId} className="mb-2 font-display text-base font-bold tracking-tight">
            Sponsors
          </h2>
          <ul className="space-y-3">
            {slots.map((sponsor, i) => (
              <li key={i}>
                {sponsor ? (
                  <SponsorCard sponsor={sponsor} placement={placement} side />
                ) : (
                  <OpenSlot placement={placement} slot={i + 1} side />
                )}
              </li>
            ))}
          </ul>
        </div>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
