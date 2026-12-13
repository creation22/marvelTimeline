"use client";

import { useState } from "react";
import type { QuizCharacter } from "@/data/quiz-characters";
import { copyText } from "@/lib/clipboard";
import { SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

const QUESTION = "Which Marvel character are you?";

/** Only rendered after the quiz is finished, so `navigator` is always there. */
export function ShareResult({ character }: { character: QuizCharacter }) {
  const [canShare, setCanShare] = useState(() => typeof navigator.share === "function");
  const [copyStatus, setCopyStatus] = useState("");

  const url = `${SITE_URL}/quiz?r=${character.slug}`;
  const text = `I got ${character.name}. ${QUESTION}`;

  const links = [
    { label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, color: "bg-[#25d366]" },
    {
      label: "X",
      href: `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
      color: "bg-[var(--pt-ink)] text-white",
    },
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      color: "bg-[#0f65d4] text-white",
    },
  ];

  async function shareNative() {
    try {
      await navigator.share({ title: QUESTION, text, url });
    } catch (error) {
      // AbortError means the person closed the share sheet. Anything else: the other buttons still work.
      if (!(error instanceof DOMException && error.name === "AbortError")) setCanShare(false);
    }
  }

  async function copyLink() {
    setCopyStatus((await copyText(url)) ? "Link copied" : `Could not copy. The link is ${url}`);
  }

  const button =
    "inline-flex min-h-12 items-center justify-center border-2 border-[var(--pt-ink)] bg-white px-4 text-[13px] font-bold shadow-[3px_3px_0_var(--pt-ink)] transition-[transform,box-shadow] hover:translate-x-px hover:translate-y-px hover:shadow-[2px_2px_0_var(--pt-ink)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none";

  return (
    <div className="mt-7">
      <h3 className="font-display text-base font-bold">Share your result</h3>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
        {links.map(({ label, href, color }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={cn(button, color)}>
            {label}
          </a>
        ))}
        <button type="button" onClick={copyLink} className={button}>
          Copy link
        </button>
        {canShare && (
          <button type="button" onClick={shareNative} className={cn(button, "bg-[var(--pt-lime)] max-sm:col-span-2")}>
            More apps
          </button>
        )}
      </div>
      <p role="status" className="mt-2 min-h-5 text-[12px] text-[var(--pt-muted)] [overflow-wrap:anywhere]">
        {copyStatus}
      </p>
    </div>
  );
}
