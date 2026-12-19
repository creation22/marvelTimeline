"use client";

import { Share2 } from "lucide-react";
import { useState } from "react";
import { canShareFiles, cardFile, isTouch } from "@/components/quiz/share-support";
import { copyText } from "@/lib/clipboard";
import { SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

const BUTTON =
  "inline-flex min-h-12 items-center justify-center gap-2 border-2 border-[var(--pt-ink)] bg-white px-4 text-[13px] font-bold shadow-[3px_3px_0_var(--pt-ink)] transition-[transform,box-shadow] hover:translate-x-px hover:translate-y-px hover:shadow-[2px_2px_0_var(--pt-ink)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none";

/**
 * The shared link opens the exam with "Your friend scored 7/10" and previews as the score card.
 * Phones get their own share menu with the card picture. Only rendered after the exam, so
 * `navigator` is always there.
 */
export function TriviaShare({
  score,
  total,
  rank,
  getPicture,
}: {
  score: number;
  total: number;
  rank: string;
  getPicture: () => Promise<Blob>;
}) {
  const [phoneMenu, setPhoneMenu] = useState(() => isTouch() && canShareFiles());
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const url = `${SITE_URL}/trivia/${score}`;
  const text = `I scored ${score}/${total} on the Marvel exam and got ${rank}. Can you beat me?`;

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

  async function openMenu() {
    if (busy) return;
    setBusy(true);
    setStatus("");
    try {
      const picture = await getPicture().catch(() => null);
      // Apps often drop a separate link when there is a picture, so it goes in the text
      if (picture) await navigator.share({ files: [cardFile(picture, `marvel-exam-${score}`)], text: `${text} ${url}` });
      else await navigator.share({ text, url });
    } catch (error) {
      const name = error instanceof DOMException ? error.name : "";
      if (name === "NotAllowedError") setStatus("Your card is ready. Press the button once more.");
      // AbortError means the person closed the menu. Anything else: show the plain buttons.
      else if (name !== "AbortError") setPhoneMenu(false);
    } finally {
      setBusy(false);
    }
  }

  async function copyLink() {
    setStatus((await copyText(`${text} ${url}`)) ? "Copied. Paste it anywhere." : `Could not copy. The link is ${url}`);
  }

  return (
    <div className="mt-4">
      <h3 className="font-display text-base font-bold">Challenge your friends</h3>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
        {phoneMenu ? (
          <button type="button" onClick={openMenu} className={cn(BUTTON, "bg-[var(--pt-lime)]")}>
            <Share2 aria-hidden className="h-4 w-4" strokeWidth={2.5} />
            Share score
          </button>
        ) : (
          links.map(({ label, href, color }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={cn(BUTTON, color)}>
              {label}
            </a>
          ))
        )}
        <button type="button" onClick={copyLink} className={BUTTON}>
          Copy link
        </button>
      </div>
      <p role="status" className="mt-2 min-h-5 text-[12px] text-[var(--pt-muted)] [overflow-wrap:anywhere]">
        {status}
      </p>
    </div>
  );
}
