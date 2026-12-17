"use client";

/**
 * Decides who sees the GLYTCH popup. It opens once per browser, as soon as it has loaded, on the pages that
 * carry the sponsor slots, and stops for good when the raffle closes.
 *
 * Add ?preview=glytch to a page's address to see it every time. ?preview=glytch-world shows what visitors
 * outside the US get.
 */
import { useCallback, useEffect, useState, type ComponentType } from "react";
import { usePathname } from "next/navigation";
import { RAFFLE } from "@/data/raffle";
import { isInUS } from "@/lib/region";
import type { GlytchPopupProps } from "./GlytchPopup";
import { loadBoxTextures } from "./glytch-box";

const PAGES = ["/", "/characters", "/comics", "/shop"];
const SEEN_KEY = "marvel-timeline-glytch-popup";
/** On a slow connection people are already reading by now, so leave them to it and try on the next page. */
const TOO_LATE_MS = 6000;

// Kept in memory too: storage throws when the browser blocks site data.
let seen = false;

function wasSeen() {
  try {
    return seen || localStorage.getItem(SEEN_KEY) !== null;
  } catch {
    return seen;
  }
}

function markSeen() {
  seen = true;
  try {
    localStorage.setItem(SEEN_KEY, "1");
  } catch {
    // Blocked or full: the in-memory copy still holds for this visit.
  }
}

export function SponsorPopupGate({ titles }: { titles: number }) {
  const pathname = usePathname();
  const [popup, setPopup] = useState<{ Popup: ComponentType<GlytchPopupProps>; raffle: boolean } | null>(null);
  const close = useCallback(() => setPopup(null), []);

  useEffect(() => {
    if (!PAGES.includes(pathname)) return;
    const preview = new URLSearchParams(location.search).get("preview");
    const forced = preview === "glytch" || preview === "glytch-world";
    if (!forced && (wasSeen() || Date.now() > Date.parse(RAFFLE.closesAt))) return;

    let cancelled = false;
    const start = performance.now();
    Promise.all([import("./GlytchPopup"), loadBoxTextures()])
      .then(([{ GlytchPopup }]) => {
        if (cancelled || (!forced && performance.now() - start > TOO_LATE_MS)) return;
        // Somebody who already opened another popup gets to finish with it
        if (document.querySelector('[role="dialog"]')) return;
        markSeen();
        setPopup({ Popup: GlytchPopup, raffle: forced ? preview === "glytch" : isInUS() });
      })
      .catch(() => {
        // Offline or blocked: the site works without it
      });
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  if (!popup || !PAGES.includes(pathname)) return null;
  return <popup.Popup titles={titles} raffle={popup.raffle} onClose={close} />;
}
