/**
 * Share links for the raffle. Nothing is stored on a server: each browser makes up its own code, the code goes
 * into the entry email, and a friend's entry names the code that invited them. pick_winners.py adds it up.
 */
import { useSyncExternalStore } from "react";
import { RAFFLE } from "@/data/raffle";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";

const CODE_KEY = "marvel-timeline-raffle-code";
const INVITER_KEY = "marvel-timeline-raffle-inviter";
/** No 0, O, 1, I or L, which people mix up when typing */
const LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const CODE = new RegExp(`^[${LETTERS}]{6}$`);

// Kept in memory too: storage throws when the browser blocks site data.
let code = "";
let inviter: string | null = null;

function read(key: string) {
  try {
    const value = localStorage.getItem(key) ?? "";
    return CODE.test(value) ? value : "";
  } catch {
    return "";
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Blocked or full: the in-memory copy still holds for this visit.
  }
}

function getCode() {
  if (code) return code;
  code = read(CODE_KEY);
  if (!code) {
    const random = crypto.getRandomValues(new Uint32Array(6));
    code = Array.from(random, (n) => LETTERS[n % LETTERS.length]).join("");
    write(CODE_KEY, code);
  }
  return code;
}

/** Whoever's link brought them here first */
function getInviter() {
  if (inviter !== null) return inviter;
  inviter = read(INVITER_KEY);
  const from = new URLSearchParams(location.search).get("from")?.toUpperCase() ?? "";
  if (!inviter && CODE.test(from) && from !== getCode()) {
    inviter = from;
    write(INVITER_KEY, from);
  }
  return inviter;
}

const subscribe = () => () => {};
const empty = () => "";

/** Both are empty in the prerendered page and filled in by the browser */
export function useRaffleShare() {
  const myCode = useSyncExternalStore(subscribe, getCode, empty);
  const invitedBy = useSyncExternalStore(subscribe, getInviter, empty);
  const link = `${SITE_URL}/raffle${myCode && `?from=${myCode}`}`;
  const message = `GLYTCH Energy is giving away ${RAFFLE.winners} free boxes on Marvel Timeline. It's free to enter (18+), and I get an extra chance if you use my link: ${link}`;
  const tweet = `${SITE_NAME} has every Marvel movie and show in order, and they're giving away ${RAFFLE.winners} free GLYTCH Energy boxes ⚡ Enter with my link: ${link} @${RAFFLE.x} #contest`;
  const body = [
    "I'd like to enter the GLYTCH raffle.\n",
    "My first name:",
    "My country:\n",
    "I am 18 or older.\n",
    "My X username, if you tweeted:",
    "My Instagram username, if you posted a story:",
    "Link to my post on another app, or attach a screenshot:\n",
    myCode && `My share code: ${myCode}`,
    invitedBy && `Invited by: ${invitedBy}`,
  ];
  return {
    code: myCode,
    link,
    tweet: `https://x.com/intent/post?text=${encodeURIComponent(tweet)}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(message)}`,
    entry: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(RAFFLE.emailSubject)}&body=${encodeURIComponent(body.filter(Boolean).join("\n"))}`,
  };
}
