import { SPONSOR_SLOTS, type Sponsor, type SponsorPlacement } from "@/data/sponsors";
import { sponsorEnquiryHref, sponsorHref } from "@/lib/sponsors";
import { cn } from "@/lib/utils";

const CARD =
  "group flex h-full items-center gap-3 border-2 border-[var(--pt-ink)] p-3 text-[var(--pt-ink)] transition-[transform,box-shadow,background-color] duration-150 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[var(--pt-blue)] sm:p-4";
const TILE =
  "flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden border-2 border-[var(--pt-ink)] font-display text-xl font-bold sm:h-14 sm:w-14";
const ACTION = "mt-1.5 block text-[11px] font-bold text-[var(--pt-ink)] group-hover:underline";

/** Invites a sponsor while a slot is open; once all are booked there is nothing to offer */
function pitch(slots: (Sponsor | null)[]): string {
  return slots.includes(null)
    ? "Sponsor a slot and keep this site live"
    : "Our sponsors keep this site live";
}

function SponsorCard({
  sponsor,
  placement,
}: {
  sponsor: Sponsor;
  placement: SponsorPlacement;
}) {
  return (
    <a
      href={sponsorHref(sponsor.url, placement)}
      target="_blank"
      rel="noopener sponsored"
      className={cn(
        CARD,
        "bg-white shadow-[3px_3px_0_var(--pt-ink)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_var(--pt-ink)]"
      )}
    >
      <span className={cn(TILE, "bg-[var(--pt-bg)]")} aria-hidden>
        <Logo sponsor={sponsor} />
      </span>
      <span className="min-w-0 flex-1">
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
}: {
  placement: SponsorPlacement;
  slot: number;
}) {
  return (
    <a
      href={sponsorEnquiryHref(placement, slot)}
      className={cn(
        CARD,
        "bg-white shadow-[3px_3px_0_var(--pt-ink)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_var(--pt-ink)] hover:bg-[var(--pt-lime)]"
      )}
    >
      <span className={cn(TILE, "border-dashed bg-[var(--pt-amber)]")} aria-hidden>
        +
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-[15px] font-bold leading-tight sm:text-base">
          Your brand here
        </span>
        <span className="mt-1 block text-[12px] leading-snug">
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
          {pitch(slots)}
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
              <SponsorCard sponsor={sponsor} placement={placement} />
            ) : (
              <OpenSlot placement={placement} slot={i + 1} />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Square logo, or the first letter of the name without one */
function Logo({ sponsor }: { sponsor: Sponsor }) {
  if (!sponsor.logo) return sponsor.name.charAt(0).toUpperCase();
  return (
    // eslint-disable-next-line @next/next/no-img-element -- small local logo; may be an SVG, which next/image rejects
    <img src={sponsor.logo} alt="" width={56} height={56} loading="lazy" decoding="async" className="h-full w-full object-contain" />
  );
}

/**
 * Page content with one small sponsor box at the left edge of the screen, in view while scrolling.
 * Put it below the page's heading, so the box starts beside the content and not beside the title.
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
  const booked = slots.filter((s) => s !== null);
  const open = slots.length - booked.length;
  const headingId = `sponsors-${placement}-side`;

  return (
    // From 1536px an equal empty column on the right keeps the page body centred under the header
    <div className="xl:grid xl:grid-cols-[176px_minmax(0,1fr)] 2xl:grid-cols-[176px_minmax(0,1fr)_176px]">
      <aside aria-labelledby={headingId} className="relative z-10 hidden pl-3 pt-5 xl:block">
        <div className="sticky top-20 border-2 border-[var(--pt-ink)] bg-white shadow-[3px_3px_0_var(--pt-ink)]">
          <p
            id={headingId}
            className="border-b-2 border-[var(--pt-ink)] bg-[var(--pt-amber)] px-2.5 py-1 font-display text-[13px] font-bold"
          >
            Sponsors
          </p>
          {booked.length > 0 && (
            <ul className="divide-y-2 divide-[var(--pt-ink)]">
              {booked.map((sponsor) => (
                <li key={sponsor.name}>
                  <a
                    href={sponsorHref(sponsor.url, placement)}
                    target="_blank"
                    rel="noopener sponsored"
                    className="group block p-2.5 hover:bg-[var(--pt-lime)]"
                  >
                    <span className="flex items-center gap-2">
                      <span
                        aria-hidden
                        className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden border-2 border-[var(--pt-ink)] bg-[var(--pt-bg)] font-display text-base font-bold"
                      >
                        <Logo sponsor={sponsor} />
                      </span>
                      <span className="line-clamp-2 min-w-0 font-display text-[13px] font-bold leading-tight [overflow-wrap:anywhere]">
                        {sponsor.name}
                      </span>
                    </span>
                    <span className="mt-1.5 line-clamp-3 text-[11px] leading-snug text-[var(--pt-muted)] group-hover:text-[var(--pt-ink)]">
                      {sponsor.tagline}
                    </span>
                    <span className="mt-1 block text-[11px] font-bold group-hover:underline">
                      {sponsor.cta ?? "Visit site"} <span aria-hidden>↗</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          {open > 0 && (
            <a
              href={sponsorEnquiryHref(placement, slots.indexOf(null) + 1)}
              className={cn("group block p-2.5", booked.length > 0 && "border-t-2 border-[var(--pt-ink)]")}
            >
              <span aria-hidden className="mb-2 flex gap-1.5">
                {Array.from({ length: open }, (_, i) => (
                  <span
                    key={i}
                    className="flex h-9 w-9 items-center justify-center border-2 border-dashed border-[var(--pt-ink)] bg-[var(--pt-amber)] font-display text-base font-bold"
                  >
                    +
                  </span>
                ))}
              </span>
              <span className="block font-display text-sm font-bold leading-tight">Your brand here</span>
              <span className="mt-0.5 block text-[11px] text-[var(--pt-muted)]">
                {open} {open === 1 ? "slot" : "slots"} open
              </span>
              <span className="mt-2 block bg-[var(--pt-ink)] py-1.5 text-center text-[11px] font-bold text-white group-hover:bg-[var(--pt-lime)] group-hover:text-[var(--pt-ink)]">
                Email to book
              </span>
            </a>
          )}
        </div>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
