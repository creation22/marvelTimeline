"use client";

import { useState, type ReactNode } from "react";
import { RAFFLE } from "@/data/raffle";
import { useRaffleShare } from "@/lib/raffle-share";
import { CONTACT_EMAIL } from "@/lib/site";
import { cn } from "@/lib/utils";

const BUTTON =
  "inline-flex min-h-12 items-center justify-center border-2 border-[var(--pt-ink)] px-5 text-sm font-bold shadow-[3px_3px_0_var(--pt-ink)] transition-[transform,box-shadow] hover:translate-x-px hover:translate-y-px hover:shadow-[2px_2px_0_var(--pt-ink)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none";

const STORY = "/images/sponsors/glytch/story.jpg";

function Way({ title, gain, children }: { title: string; gain: string; children: ReactNode }) {
  return (
    <li>
      <h3 className="font-display text-lg font-bold leading-tight [overflow-wrap:anywhere]">{title}</h3>
      <p className="mb-3 mt-0.5 text-[13px]">{gain}</p>
      {children}
    </li>
  );
}

/** The two steps on /raffle: enter by email, then share a personal link for extra chances. */
export function RaffleEntry() {
  const { code, link, whatsapp, tweet, entry } = useRaffleShare();
  const [copied, setCopied] = useState(false);
  const [storyReady, setStoryReady] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      // Not allowed here: the link is on the page to copy by hand
    }
  };

  /** Phones can hand the picture straight to Instagram. Anywhere else it downloads. */
  const shareStory = async () => {
    try {
      const blob = await (await fetch(STORY)).blob();
      const file = new File([blob], "glytch-raffle-story.jpg", { type: "image/jpeg" });
      if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file] });
      } else {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = file.name;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
      }
      setStoryReady(true);
    } catch {
      // They closed the share sheet, or are offline: the button is still there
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

      <div
        id="share"
        className="mt-10 scroll-mt-28 border-2 border-[var(--pt-ink)] bg-[var(--pt-amber)] p-4 shadow-[5px_5px_0_var(--pt-ink)] sm:p-5"
      >
        <h2 className="text-balance font-display text-2xl font-bold tracking-tight">
          Share with friends and family to increase your chances
        </h2>
        <ul className="mt-4 space-y-5">
          <Way
            title="Post about marveltimeline.space on any other app"
            gain={`Worth the most: ${RAFFLE.otherApp} extra chances`}
          >
            <p>
              TikTok, Reddit, YouTube, Facebook, anywhere. Put the link in your entry email, or attach a screenshot.
            </p>
            <a href={entry} className={cn(BUTTON, "mt-3 bg-white")}>
              Email us your post
            </a>
          </Way>
          <Way
            title="Send your link on WhatsApp"
            gain={`1 extra chance for each friend who enters, up to ${RAFFLE.maxExtra}`}
          >
            <p className="mb-3 select-all border-2 border-[var(--pt-ink)] bg-white px-3 py-2.5 text-[13px] [overflow-wrap:anywhere]">
              {link}
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={whatsapp} target="_blank" rel="noopener" className={cn(BUTTON, "bg-[#25d366]")}>
                Share on WhatsApp
              </a>
              <button type="button" onClick={copy} className={cn(BUTTON, "bg-white")}>
                <span aria-live="polite">{copied ? "Link copied" : "Copy link"}</span>
              </button>
            </div>
          </Way>
          <Way title={`Tweet about the site and tag @${RAFFLE.x}`} gain={`Worth more: ${RAFFLE.perPost} extra chances`}>
            <a href={tweet} target="_blank" rel="noopener" className={cn(BUTTON, "bg-[var(--pt-ink)] text-white")}>
              Write the tweet
            </a>
          </Way>
          <Way
            title={`Post an Instagram story and tag @${RAFFLE.instagram}`}
            gain={`Worth more: ${RAFFLE.perPost} extra chances`}
          >
            <button type="button" onClick={shareStory} className={cn(BUTTON, "bg-white")}>
              Get the story picture
            </button>
            <p className="mt-3 text-[13px]" aria-live="polite">
              {storyReady
                ? `Picture ready. Post it as a story, tag @${RAFFLE.instagram} and add your link.`
                : "Use our picture or make your own."}
            </p>
          </Way>
        </ul>
        <p className="mt-5 border-t-2 border-[var(--pt-ink)] pt-4">
          <b>Make it count:</b> put your X or Instagram username, or your post, in your entry email. Already entered?
          Send your entry again with it. You keep your first entry.
        </p>
      </div>
    </>
  );
}
