/**
 * Paid sponsor slots, grouped by the page they appear on.
 *
 * Sell a slot:   replace a `null` with the sponsor's details.
 * Free a slot:   put `null` back. It shows as open, with a contact link.
 * Hide a page's sponsors: leave its list empty.
 *
 * Each slot is a square with the sponsor's logo, which links to the sponsor.
 * Wide screens (1280px and up) show them as a strip on the left that stays in
 * view while scrolling. Keep to 3 per page: a 4th falls off the bottom of short
 * laptop screens. Narrower screens show them side by side.
 *
 * Example:
 *   {
 *     name: "Acme Comics",
 *     tagline: "Back issues and box sets, shipped worldwide.",
 *     url: "https://acme.example",
 *     logo: "/images/sponsors/acme.webp",
 *   }
 *
 * Logos must be saved in public/images/sponsors/. The site's security policy
 * blocks images loaded from other domains.
 */
export interface Sponsor {
  name: string;
  /** One short line, shown when the mouse rests on the logo. */
  tagline: string;
  /** Full https:// address. Tracking tags are added automatically. */
  url: string;
  /** Square image, at least 264 x 264. Without one, the first letter of the name is shown. */
  logo?: string;
  /** Link under the name to a page on this site, such as a raffle. Remove it when the offer ends. */
  offer?: { label: string; href: string };
}

export type SponsorPlacement = "timeline" | "characters" | "comics" | "shop";

/** First spot for Doomsday launch week. The raffle is in src/data/raffle.ts. */
export const GLYTCH: Sponsor = {
  name: "GLYTCH Energy",
  tagline: "Zero-sugar gamer fuel. Mystery loot inside every box.",
  url: "https://glytchenergy.com/?utm_source=marveltimeline&utm_medium=sponsor&utm_campaign=doomsday_2026",
  logo: "/images/sponsors/glytch.webp",
  offer: { label: "Win a free box, US only", href: "/raffle" },
};

const UNCENSORED: Sponsor = {
  name: "Uncensored Character Mode",
  tagline: "Chat with AI characters, or create your own with a personality, story and voice.",
  url: "https://uncensored.com/ai/character",
  logo: "/images/sponsors/uncensored.webp",
};

/** Stays last. The first spot is the one we sell. */
const SURPLUS: Sponsor = {
  name: "Surplus Intelligence",
  tagline: "The open market for AI inference. Buy the cheapest inference, or sell your credits.",
  url: "https://www.surplusintelligence.ai/",
  logo: "/images/sponsors/surplus.webp",
};

export const SPONSOR_SLOTS: Record<SponsorPlacement, (Sponsor | null)[]> = {
  timeline: [GLYTCH, UNCENSORED, SURPLUS],
  characters: [GLYTCH, UNCENSORED, SURPLUS],
  comics: [GLYTCH, UNCENSORED, SURPLUS],
  shop: [GLYTCH, UNCENSORED, SURPLUS],
};
