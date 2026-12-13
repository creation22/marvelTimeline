/**
 * Paid sponsor slots, grouped by the page they appear on.
 *
 * Sell a slot:   replace a `null` with the sponsor's details.
 * Free a slot:   put `null` back. It shows as open, with a contact link.
 * Add a slot:    add another `null` to the list (the grid is 3 wide on desktop).
 * Hide a page's section: leave its list empty.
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
  /** Button text. Defaults to "Visit site". */
  cta?: string;
}

export type SponsorPlacement = "timeline" | "characters" | "comics";

const SURPLUS: Sponsor = {
  name: "Surplus",
  tagline: "Cut your inference cost in half",
  url: "https://www.surplusintelligence.ai/",
  logo: "/images/surplus-mark.webp",
};

export const SPONSOR_SLOTS: Record<SponsorPlacement, (Sponsor | null)[]> = {
  timeline: [SURPLUS, null, null],
  characters: [SURPLUS, null, null],
  comics: [SURPLUS, null, null],
};
