import { useSyncExternalStore } from "react";

/**
 * Amazon Associates settings. Paste your tracking IDs into `tag`.
 * US IDs look like "yourname-20" and India IDs like "yourname-21". Each store
 * needs its own Associates account: a US tag earns nothing on amazon.in.
 *
 * While a tag is empty the links still work, but earn nothing, and the
 * "As an Amazon Associate" line stays hidden because it would not be true yet.
 *
 * Amazon's rules for these links: no prices and no Amazon photos unless they
 * come from its API, and no link shorteners or redirects.
 */
export const AMAZON_STORES = {
  us: { label: "US", host: "www.amazon.com", tag: "" },
  in: { label: "India", host: "www.amazon.in", tag: "creation22-21" },
};

export type AmazonStore = keyof typeof AMAZON_STORES;

export const AMAZON_STORE_IDS = Object.keys(AMAZON_STORES) as AmazonStore[];

/** Amazon requires this exact sentence wherever tagged links are shown */
export const AMAZON_DISCLOSURE = "As an Amazon Associate I earn from qualifying purchases.";

export function isAffiliate(store: AmazonStore): boolean {
  return AMAZON_STORES[store].tag !== "";
}

export function amazonSearchUrl(store: AmazonStore, query: string): string {
  const { host, tag } = AMAZON_STORES[store];
  const url = new URL(`https://${host}/s`);
  url.searchParams.set("k", query);
  if (tag) url.searchParams.set("tag", tag);
  return url.toString();
}

/** Google asks for rel="sponsored" on links that earn money */
export function amazonRel(store: AmazonStore): string {
  return isAffiliate(store) ? "noopener sponsored" : "noopener noreferrer";
}

/* ------------------------------------------------------------------ */
/* The visitor's store: their own pick, else a guess from the time zone */
/* ------------------------------------------------------------------ */

const STORAGE_KEY = "marveltimeline.amazonStore";
const listeners = new Set<() => void>();
/** In-memory pick, so the switch still works when storage is blocked */
let picked: AmazonStore | null = null;
let guessed: AmazonStore | null = null;

function isStore(value: unknown): value is AmazonStore {
  return typeof value === "string" && Object.hasOwn(AMAZON_STORES, value);
}

function guessStore(): AmazonStore {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return zone === "Asia/Kolkata" || zone === "Asia/Calcutta" ? "in" : "us";
}

function getStore(): AmazonStore {
  if (picked) return picked;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isStore(saved)) return saved;
  } catch {
    // Storage blocked: fall through to the guess
  }
  return (guessed ??= guessStore());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setAmazonStore(store: AmazonStore) {
  picked = store;
  try {
    window.localStorage.setItem(STORAGE_KEY, store);
  } catch {
    // Storage blocked: `picked` keeps it for this visit
  }
  for (const l of listeners) l();
}

/** Pages are prerendered with US links, then switch in the browser if needed */
export function useAmazonStore(): AmazonStore {
  return useSyncExternalStore(subscribe, getStore, () => "us");
}
