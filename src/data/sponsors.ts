/**
 * Paid sponsor slots, grouped by the page they appear on.
 *
 * Sell a slot:   replace a `null` with the sponsor's details.
 * Free a slot:   put `null` back. It shows as open, with a contact link.
 * Hide a page's sponsors: leave its list empty.
 *
 * The slots show as a row on screens below 1280px. Wider screens show no sponsors.
 *
 * Example:
 *   {
 *     name: "Acme Comics",
 *     tagline: "Back issues and box sets, shipped worldwide.",
 *     url: "https://acme.example",
 *     logo: "/images/sponsors/acme.webp",
 *     cta: "Shop now",
 *   }
 *
 * Logos must be saved in public/images/sponsors/. The site's security policy
 * blocks images loaded from other domains.
 */
export interface Sponsor {
  name: string;
  /** One short line. Cut off after two lines. */
  tagline: string;
  /** Full https:// address. Tracking tags are added automatically. */
  url: string;
  /** Square image, at least 112 x 112. Without one, the first letter of the name is shown. */
  logo?: string;
  /** Button text, up to about 12 characters. Defaults to "Visit site". */
  cta?: string;
}

export type SponsorPlacement = "timeline" | "characters" | "comics" | "shop";

export const SPONSOR_SLOTS: Record<SponsorPlacement, (Sponsor | null)[]> = {
  timeline: [null, null, null],
  characters: [null, null, null],
  comics: [null, null, null],
  shop: [null, null, null],
};
