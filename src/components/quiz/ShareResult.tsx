"use client";

import { useState } from "react";
import type { QuizHero } from "@/data/quiz";
import { copyText } from "@/lib/clipboard";
import { SITE_URL } from "@/lib/site";

/** Only rendered after the quiz is finished, so `navigator` is always there. */
export function ShareResult({ hero }: { hero: QuizHero }) {
  const [useNative, setUseNative] = useState(() => typeof navigator.share === "function");
  const [copyStatus, setCopyStatus] = useState("");

  const url = `${SITE_URL}/quiz?r=${hero.slug}`;
  const text = `I got ${hero.name}. Which Avenger are you?`;

  async function shareNative() {
    try {
      await navigator.share({ title: "Which Avenger are you?", text, url });
    } catch (error) {
      // AbortError means the person closed the share sheet. Anything else: offer the plain links.
      if (!(error instanceof DOMException && error.name === "AbortError")) setUseNative(false);
    }
  }

  async function copyLink() {
    setCopyStatus((await copyText(url)) ? "Link copied" : `Could not copy. The link is ${url}`);
  }

  const buttonClass =
    "inline-flex min-h-11 items-center border-2 border-[var(--pt-ink)] bg-white px-4 text-[13px] font-bold hover:bg-[var(--pt-amber)]";

  return (
    <div className="mt-6 border-t-2 border-[var(--pt-ink)] pt-4">
      <h3 className="font-display text-base font-bold">Share your result</h3>
      <div className="mt-3 flex flex-wrap gap-3">
        {useNative ? (
          <button type="button" onClick={shareNative} className={buttonClass}>
            Share
          </button>
        ) : (
          <>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass}
            >
              WhatsApp
            </a>
            <a
              href={`https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass}
            >
              X
            </a>
            <button type="button" onClick={copyLink} className={buttonClass}>
              Copy link
            </button>
            <p role="status" className="min-h-5 w-full text-[12px] text-[var(--pt-muted)] [overflow-wrap:anywhere]">
              {copyStatus}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
