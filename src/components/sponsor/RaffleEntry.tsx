"use client";

import { useState } from "react";
import { RAFFLE } from "@/data/raffle";
import { useRaffleShare } from "@/lib/raffle-share";
import { CONTACT_EMAIL } from "@/lib/site";
import { cn } from "@/lib/utils";

const BUTTON =
  "inline-flex min-h-12 items-center justify-center border-2 border-[var(--pt-ink)] px-5 text-sm font-bold shadow-[3px_3px_0_var(--pt-ink)] transition-[transform,box-shadow] hover:translate-x-px hover:translate-y-px hover:shadow-[2px_2px_0_var(--pt-ink)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none";

/** The two steps on /raffle: enter by email, then share a personal link for extra chances. */
export function RaffleEntry() {
  const { code, link, whatsapp, entry } = useRaffleShare();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      // Not allowed here: the link is on the page to copy by hand
    }
  };

  return (
    <>
      <h2 className="font-display text-2xl font-bold tracking-tight">How to enter</h2>
      <p className="mt-2">Send us an email with your first name and country. That&apos;s your entry.</p>
      <a href={entry} className={cn(BUTTON, "mt-4 bg-[var(--pt-amber)]")}>
        Enter by email
      </a>
      <p className="mt-4 text-[13px] text-[var(--pt-muted)]">
        Button not working? Write to{" "}
        <span className="font-semibold text-[var(--pt-ink)] [overflow-wrap:anywhere]">{CONTACT_EMAIL}</span> with the
        subject &ldquo;{RAFFLE.emailSubject}&rdquo;{code && ` and the line \u201cMy share code: ${code}\u201d`}.
      </p>

      <h2 className="mt-10 font-display text-2xl font-bold tracking-tight">Share it for more chances</h2>
      <p className="mt-2">
        This is your own link. Each friend who enters through it gives you one more chance to win, up to{" "}
        {RAFFLE.maxExtra} extra. Send it to your friends and group chats.
      </p>
      <p className="mt-3 select-all border-2 border-[var(--pt-ink)] bg-white px-3 py-2.5 text-[13px] [overflow-wrap:anywhere]">
        {link}
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <a href={whatsapp} target="_blank" rel="noopener" className={cn(BUTTON, "bg-[#25d366]")}>
          Share on WhatsApp
        </a>
        <button type="button" onClick={copy} className={cn(BUTTON, "bg-white")}>
          <span aria-live="polite">{copied ? "Link copied" : "Copy link"}</span>
        </button>
      </div>
      <p className="mt-4 text-[13px] text-[var(--pt-muted)]">
        It only counts if you enter too. Already entered before you had a link? Send your entry again, so we know the
        link is yours. You keep your first entry.
      </p>
    </>
  );
}
