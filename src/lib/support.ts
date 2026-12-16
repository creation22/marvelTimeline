import { useSyncExternalStore } from "react";
import { isInIndia } from "./region";

/** Where the Support buttons send people. Just a Thanks takes UPI only, so it is for India. */
const COFFEE = { url: "https://buymeacoffee.com/creation22", inIndia: false };
const THANKS = { url: "https://justathanks.com/creation", inIndia: true };

const SUPPORT_URLS = [COFFEE.url, THANKS.url];

export function isSupportLink(link: HTMLAnchorElement): boolean {
  return SUPPORT_URLS.includes(link.href);
}

const subscribe = () => () => {};
const getSupport = () => (isInIndia() ? THANKS : COFFEE);

/** Pages are prerendered with Buy Me a Coffee, then switch in the browser for visitors in India */
export function useSupport() {
  return useSyncExternalStore(subscribe, getSupport, () => COFFEE);
}
