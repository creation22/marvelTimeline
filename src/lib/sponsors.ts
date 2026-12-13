import type { SponsorPlacement } from "@/data/sponsors";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

const PLACEMENT_LABEL: Record<SponsorPlacement, string> = {
  timeline: "Timeline page",
  characters: "Characters page",
  comics: "Comics page",
  shop: "Shop page",
};

/**
 * Sponsor link with utm tags, so sponsors can see this site's clicks in their
 * own analytics. Tags the sponsor already put in the link are kept.
 */
export function sponsorHref(url: string, placement: SponsorPlacement): string {
  const out = new URL(url);
  const tags = {
    utm_source: "marveltimeline",
    utm_medium: "sponsor",
    utm_campaign: placement,
  };
  for (const [key, value] of Object.entries(tags)) {
    if (!out.searchParams.has(key)) out.searchParams.set(key, value);
  }
  return out.toString();
}

/** Email link for an open slot, with the slot already named in the subject. */
export function sponsorEnquiryHref(placement: SponsorPlacement, slot: number): string {
  const subject = `Sponsor ${SITE_NAME}: ${PLACEMENT_LABEL[placement]}, slot ${slot}`;
  const body = "Hi, I'd like to sponsor this slot.\n\nBrand:\nWebsite:\nPreferred dates:\n";
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
