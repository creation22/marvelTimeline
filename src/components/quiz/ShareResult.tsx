"use client";

import { Share2 } from "lucide-react";
import { useState, type MouseEvent } from "react";
import type { QuizCharacter } from "@/data/quiz-characters";
import { copyText } from "@/lib/clipboard";
import { SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";
import { canCopyPictures, canShareFiles, cardFile, isTouch } from "./share-support";
import type { GetPicture } from "./useCardPicture";

const QUESTION = "Which Marvel character are you?";

/** Browsers stop trusting a click after about five seconds, so do not wait for a slow picture longer than this */
const COPY_LIMIT = 3000;

/**
 * A link to WhatsApp, X or Facebook can only carry text. So phones get one button that hands the card to
 * their own share menu, and computers copy the card so that it can be pasted. The shared link also
 * previews as the character's card.
 *
 * Only rendered after the quiz is finished, so `navigator` is always there.
 */
export function ShareResult({ character, getPicture }: { character: QuizCharacter; getPicture: GetPicture }) {
  const [menu, setMenu] = useState(() => ({
    files: canShareFiles(),
    any: typeof navigator.share === "function",
  }));
  const [copies] = useState(() => canCopyPictures() && !isTouch());
  const [touch] = useState(isTouch);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [tabBlocked, setTabBlocked] = useState(false);

  const url = `${SITE_URL}/quiz/${character.slug}`;
  const text = `I got ${character.name}. ${QUESTION}`;
  const phoneMenu = touch && menu.files;

  const links = [
    {
      label: "WhatsApp",
      href: `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`,
      color: "bg-[#25d366]",
      takesPaste: true,
    },
    {
      label: "X",
      href: `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
      color: "bg-[var(--pt-ink)] text-white",
      takesPaste: true,
    },
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      color: "bg-[#0f65d4] text-white",
      // Its share window has no place for a picture. The link preview shows the card there.
      takesPaste: false,
    },
  ];

  async function openLink(e: MouseEvent<HTMLAnchorElement>, label: string, href: string, takesPaste: boolean) {
    // Leave it to the link itself
    if (!copies || !takesPaste || e.ctrlKey || e.metaKey || e.shiftKey || tabBlocked) return;
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    const copied = await Promise.race([
      getPicture("image/png")
        .then((picture) => navigator.clipboard.write([new ClipboardItem({ "image/png": picture })]))
        .then(
          () => true,
          () => false
        ),
      new Promise<false>((resolve) => setTimeout(() => resolve(false), COPY_LIMIT)),
    ]);
    setBusy(false);

    const tab = window.open(href, "_blank");
    if (tab) tab.opener = null;
    // The next click uses the plain link, which no browser blocks
    else setTabBlocked(true);
    setStatus(
      `${copied ? "Card copied. Paste it into your post." : "Could not copy the card. Download it and add it to your post."}${
        tab ? "" : ` Click ${label} again to open it.`
      }`
    );
  }

  async function openMenu() {
    if (busy) return;
    setBusy(true);
    setStatus("");
    try {
      if (menu.files) {
        const picture = await getPicture("image/jpeg").catch(() => null);
        // Apps often drop a separate link when there is a picture, so it goes in the text
        if (picture) await navigator.share({ files: [cardFile(picture, character.slug)], text: `${text} ${url}` });
        else setStatus("Could not make the picture. Check your connection and try again.");
      } else {
        await navigator.share({ title: QUESTION, text, url });
      }
    } catch (error) {
      const name = error instanceof DOMException ? error.name : "";
      if (name === "NotAllowedError") setStatus("Your card is ready. Press the button once more.");
      // AbortError means the person closed the menu. Anything else: fall back to the other buttons.
      else if (name !== "AbortError") setMenu(menu.files ? { files: false, any: true } : { files: false, any: false });
    } finally {
      setBusy(false);
    }
  }

  async function copyLink() {
    setStatus((await copyText(url)) ? "Link copied" : `Could not copy. The link is ${url}`);
  }

  const button =
    "inline-flex min-h-12 items-center justify-center gap-2 border-2 border-[var(--pt-ink)] bg-white px-4 text-[13px] font-bold shadow-[3px_3px_0_var(--pt-ink)] transition-[transform,box-shadow] hover:translate-x-px hover:translate-y-px hover:shadow-[2px_2px_0_var(--pt-ink)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none";
  const hint = phoneMenu
    ? "Send your card to WhatsApp, Instagram, X or any other app."
    : copies && "WhatsApp and X open with your card copied. Paste it into your post.";

  return (
    <div className="mt-4">
      <h3 className="font-display text-base font-bold">Share your card</h3>
      {hint && <p className="mt-1 text-[13px] leading-relaxed text-[var(--pt-muted)]">{hint}</p>}
      <div className="mt-3 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
        {phoneMenu ? (
          <button type="button" onClick={openMenu} className={cn(button, "bg-[var(--pt-lime)]")}>
            <Share2 aria-hidden className="h-4 w-4" strokeWidth={2.5} />
            Share card
          </button>
        ) : (
          links.map(({ label, href, color, takesPaste }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => openLink(e, label, href, takesPaste)}
              className={cn(button, color)}
            >
              {label}
            </a>
          ))
        )}
        <button type="button" onClick={copyLink} className={button}>
          Copy link
        </button>
        {menu.any && !phoneMenu && (
          <button type="button" onClick={openMenu} className={cn(button, "bg-[var(--pt-lime)] max-sm:col-span-2")}>
            More apps
          </button>
        )}
      </div>
      <p role="status" className="mt-2 min-h-5 text-[12px] text-[var(--pt-muted)] [overflow-wrap:anywhere]">
        {status}
      </p>
    </div>
  );
}
