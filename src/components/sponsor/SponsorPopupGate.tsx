"use client";

/**
 * Decides who sees the GLYTCH popup. It opens once per browser, after 5 seconds on the site, on the pages that
 * carry the sponsor slots, and stops for good when the raffle closes.
 *
 * Add ?preview=glytch to a page's address to see it every time, without the wait.
 */
import { useCallback, useEffect, useState, type ComponentType } from "react";
import { usePathname } from "next/navigation";
import { RAFFLE } from "@/data/raffle";
import type { GlytchPopupProps } from "./GlytchPopup";
import { loadBoxTextures } from "./glytch-box";

const PAGES = ["/", "/characters", "/comics", "/shop"];
const SEEN_KEY = "marvel-timeline-glytch-popup";
const STAY_MS = 5000;
const TICK_MS = 250;

/** Time on the site so far. Adds up across pages, and only while the tab is in view. */
let stayMs = 0;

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

/** Not while they are typing, or busy with another popup */
function isBusy() {
  return !!document.querySelector('[role="dialog"]') || !!document.activeElement?.matches("input, textarea, select");
}

export function SponsorPopupGate({ titles }: { titles: number }) {
  const pathname = usePathname();
  const [popup, setPopup] = useState<{ Popup: ComponentType<GlytchPopupProps> } | null>(null);
  const close = useCallback(() => setPopup(null), []);

  useEffect(() => {
    if (!PAGES.includes(pathname)) return;
    const forced = new URLSearchParams(location.search).get("preview") === "glytch";
    if (!forced && (wasSeen() || Date.now() > Date.parse(RAFFLE.closesAt))) return;

    let cancelled = false;
    let timer = 0;
    let ready: (() => void) | null = null;
    // Fetched during the wait, so it opens on time
    Promise.all([import("./GlytchPopup"), loadBoxTextures()])
      .then(([{ GlytchPopup }]) => {
        if (cancelled) return;
        ready = () => {
          markSeen();
          setPopup({ Popup: GlytchPopup });
        };
        if (forced) ready();
      })
      .catch(() => {
        // Offline or blocked: the site works without it
      });
    if (!forced) {
      timer = window.setInterval(() => {
        if (document.hidden) return;
        stayMs += TICK_MS;
        if (stayMs < STAY_MS || !ready || isBusy()) return;
        window.clearInterval(timer);
        // Checked again: another tab may have shown it in the meantime
        if (!wasSeen()) ready();
      }, TICK_MS);
    }
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [pathname]);

  if (!popup || !PAGES.includes(pathname)) return null;
  return <popup.Popup titles={titles} onClose={close} />;
}
