import { SPONSOR_SLOTS, type Sponsor, type SponsorPlacement } from "@/data/sponsors";
import { sponsorEnquiryHref, sponsorHref } from "@/lib/sponsors";
import { cn } from "@/lib/utils";

const TILE = "flex h-22 w-22 items-center justify-center bg-white transition-[box-shadow,border-color,background-color] duration-150";

/** The logo is the link. Its name sits underneath. */
function Brand({ sponsor, placement }: { sponsor: Sponsor; placement: SponsorPlacement }) {
  return (
    <a
      href={sponsorHref(sponsor.url, placement)}
      target="_blank"
      rel="noopener sponsored"
      title={sponsor.tagline}
      className="group block w-22"
    >
      <span
        aria-hidden
        className={cn(TILE, "border-2 border-[var(--pt-ink)] p-2 group-hover:shadow-[4px_4px_0_var(--pt-amber)]")}
      >
        {sponsor.logo ? (
          // eslint-disable-next-line @next/next/no-img-element -- small local logo; may be an SVG, which next/image rejects
          <img src={sponsor.logo} alt="" width={68} height={68} loading="lazy" decoding="async" className="h-full w-full object-contain" />
        ) : (
          <span className="font-display text-4xl font-bold">{sponsor.name.charAt(0).toUpperCase()}</span>
        )}
      </span>
      <span className="mt-1.5 line-clamp-2 text-center font-display text-[12px] font-bold leading-tight group-hover:underline">
        {sponsor.name}
      </span>
    </a>
  );
}

function OpenSlot({ placement, slot }: { placement: SponsorPlacement; slot: number }) {
  return (
    <a
      href={sponsorEnquiryHref(placement, slot)}
      aria-label={`Put your logo in slot ${slot}`}
      className={cn(
        TILE,
        "border-2 border-dashed border-[var(--pt-ink)]/60 font-display text-[12px] font-bold leading-tight hover:border-solid hover:border-[var(--pt-ink)] hover:bg-[var(--pt-amber)]"
      )}
    >
      Your logo
    </a>
  );
}

function Slots({ placement, className }: { placement: SponsorPlacement; className: string }) {
  return (
    <ul className={cn("flex", className)}>
      {SPONSOR_SLOTS[placement].map((sponsor, i) => (
        <li key={i}>
          {sponsor ? <Brand sponsor={sponsor} placement={placement} /> : <OpenSlot placement={placement} slot={i + 1} />}
        </li>
      ))}
    </ul>
  );
}

/** Sponsor logos side by side, for screens below 1280px. Wider screens get SponsorSidebarLayout. */
export function SponsorRow({ placement, className }: { placement: SponsorPlacement; className?: string }) {
  if (SPONSOR_SLOTS[placement].length === 0) return null;
  const headingId = `sponsors-${placement}-row`;
  return (
    <section aria-labelledby={headingId} className={cn("xl:hidden", className)}>
      <h2 id={headingId} className="mb-2 font-display text-[13px] font-bold">
        Sponsors
      </h2>
      <Slots placement={placement} className="flex-wrap gap-3" />
    </section>
  );
}

/**
 * Page content with a strip of sponsor logos down the left edge of the screen, in view while scrolling.
 * Put it below the page's heading, so the strip starts beside the content and not beside the title.
 * Left side, because the timeline's character rail uses the right.
 * Below 1280px there is no room, so only the page content renders; use SponsorRow there.
 */
export function SponsorSidebarLayout({
  placement,
  children,
}: {
  placement: SponsorPlacement;
  children: React.ReactNode;
}) {
  if (SPONSOR_SLOTS[placement].length === 0) return <>{children}</>;
  const headingId = `sponsors-${placement}-side`;
  return (
    // From 1536px an equal empty column on the right keeps the page content centred under the header
    <div className="xl:grid xl:grid-cols-[120px_minmax(0,1fr)] 2xl:grid-cols-[120px_minmax(0,1fr)_120px]">
      <aside aria-labelledby={headingId} className="relative z-10 hidden pl-4 pt-5 xl:block">
        <div className="sticky top-[max(5rem,calc(50vh-11rem))] w-22">
          <p id={headingId} className="mb-2 text-center font-display text-[13px] font-bold">
            Sponsors
          </p>
          <Slots placement={placement} className="flex-col gap-3" />
        </div>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
