export interface Supporter {
  /** The name they gave with their support. Never an email address, or a full name they did not offer. */
  name: string;
  /** Such as "December 2026" */
  since: string;
  /** Their own words, if they left a message */
  message?: string;
  /** Picture of their message, shown in place of the text. Crop out any email address. */
  screenshot?: { src: string; width: number; height: number };
}

/**
 * Everyone on /supporters, first supporter first. Add new ones at the end, then update
 * the "/supporters" date in src/app/sitemap.ts.
 */
export const SUPPORTERS: Supporter[] = [
  {
    name: "Jonathan H",
    since: "December 2026",
    message: "You sir, are a dude of all dudes!",
    screenshot: { src: "/images/supporters/jonathan-h.png", width: 420, height: 244 },
  },
];
