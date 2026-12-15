export interface Supporter {
  /** The name they gave with their support. Never an email address, or a full name they did not offer. */
  name: string;
  /** Such as "December 2026" */
  since: string;
  /** Their own words, if they left a message */
  message?: string;
}

/**
 * Everyone on /supporters, first supporter first. Add new ones at the end, then update
 * the "/supporters" date in src/app/sitemap.ts. Amounts are never shown.
 */
export const SUPPORTERS: Supporter[] = [
  { name: "Jonathan H", since: "December 2026", message: "You sir, are a dude of all dudes!" },
];
