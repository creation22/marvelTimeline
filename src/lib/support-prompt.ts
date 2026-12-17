"use client";

/**
 * Opens the support popup by itself once somebody has spent 40 seconds on the site.
 * Time adds up across pages, and only while the tab is in view and being used.
 */
import { useEffect } from "react";
import { isSupportLink } from "@/lib/support";

const STAY_MS = 40 * 1000;
const TICK_MS = 1000;
/** No scroll, tap or key for this long means they have walked away. */
const IDLE_MS = 45 * 1000;
/** After the popup has been seen once, leave them alone for this long. */
const REST_MS = 30 * 24 * 60 * 60 * 1000;

const STAY_KEY = "marvel-timeline-stay-ms";
/** When the popup was last seen, or "clicked" once they went to pay. */
const PROMPT_KEY = "marvel-timeline-support-prompt";
const CLICKED = "clicked";

// Kept in memory too: storage throws when the browser blocks site data.
let stayMs = 0;
let seenThisVisit = false;

function read(store: "localStorage" | "sessionStorage", key: string) {
  try {
    return window[store].getItem(key);
  } catch {
    return null;
  }
}

function write(store: "localStorage" | "sessionStorage", key: string, value: string) {
  try {
    window[store].setItem(key, value);
  } catch {
    // Blocked or full: the in-memory copy still holds for this visit.
  }
}

function canPrompt() {
  if (seenThisVisit) return false;
  const last = read("localStorage", PROMPT_KEY);
  if (last === CLICKED) return false;
  return !last || !(Date.now() - Number(last) < REST_MS);
}

/** Call whenever the popup opens, by itself or from a button. */
export function markSupportSeen() {
  seenThisVisit = true;
  if (read("localStorage", PROMPT_KEY) !== CLICKED) {
    write("localStorage", PROMPT_KEY, String(Date.now()));
  }
}

/** Once they go to pay, the popup never opens by itself for them again. */
function markSupportClicked() {
  seenThisVisit = true;
  write("localStorage", PROMPT_KEY, CLICKED);
}

function isTyping() {
  return !!document.activeElement?.matches("input, textarea, select, [contenteditable]");
}

/** `paused` is for moments when a popup would be in the way. `onPrompt` must be stable. */
export function useSupportPrompt(onPrompt: () => void, paused: boolean) {
  useEffect(() => {
    // Any link out to pay counts, the footer's included
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element && e.target.closest<HTMLAnchorElement>("a[href]");
      if (link && isSupportLink(link)) markSupportClicked();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (paused || !canPrompt()) return;
    stayMs = Math.max(stayMs, Number(read("sessionStorage", STAY_KEY)) || 0);

    let lastActive = Date.now();
    const onActivity = () => {
      lastActive = Date.now();
    };
    const events = ["scroll", "pointerdown", "pointermove", "keydown"] as const;
    events.forEach((name) => window.addEventListener(name, onActivity, { passive: true }));

    const timer = window.setInterval(() => {
      if (document.hidden || Date.now() - lastActive > IDLE_MS) return;
      // Time spent on the sponsor popup does not count, so this one never lands on top of it
      if (document.querySelector("[data-sponsor-popup]")) return;
      stayMs += TICK_MS;
      write("sessionStorage", STAY_KEY, String(stayMs));
      if (stayMs < STAY_MS || isTyping()) return;
      window.clearInterval(timer);
      // Checked again: another tab may have shown it in the meantime
      if (canPrompt()) onPrompt();
    }, TICK_MS);

    return () => {
      window.clearInterval(timer);
      events.forEach((name) => window.removeEventListener(name, onActivity));
    };
  }, [paused, onPrompt]);
}
