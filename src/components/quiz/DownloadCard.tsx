"use client";

import { Download } from "lucide-react";
import { useState } from "react";
import { canShareFiles, cardFile, cardFileName, isInAppBrowser, isIOS, isTouch } from "./share-support";
import type { GetPicture } from "./useCardPicture";

interface Saved {
  /** The picture belongs to this name and character. A new name makes a new getPicture. */
  from: GetPicture;
  status: string;
  /** Phones only: the card itself, to press and hold */
  picture?: string;
}

/** The page's security policy allows data: pictures but not blob: ones */
function toDataUrl(picture: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(picture);
  });
}

function saveFile(picture: Blob, name: string) {
  const url = URL.createObjectURL(picture);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  // Some phones read the file only after the person says yes to the download
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

/**
 * No single way to save a picture works on every phone:
 * - iPhones put a downloaded file in the Files app. Their share menu has "Save Image", which goes to Photos.
 * - Browsers inside apps like Instagram ignore downloads and do not report an error.
 * So phones also get the card on the page, where it can be held to save it. Browsers never say whether a
 * download worked, so the text must not promise that it did.
 *
 * Only rendered after the quiz is finished, so `navigator` is always there.
 */
export function DownloadCard({ slug, getPicture }: { slug: string; getPicture: GetPicture }) {
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState<Saved>();
  const shown = saved?.from === getPicture ? saved : undefined;

  async function download() {
    if (busy) return;
    setBusy(true);
    setSaved(undefined);
    const show = (status: string, picture?: string) => setSaved({ from: getPicture, status, picture });

    let card: Blob;
    let picture: string | undefined;
    try {
      card = await getPicture("image/jpeg");
      if (isTouch()) picture = await toDataUrl(card);
    } catch {
      show("Could not make the picture. Check your connection and try again.");
      return;
    } finally {
      setBusy(false);
    }

    const hold = "Press and hold the card below, then save the image.";
    if (isIOS() && canShareFiles()) {
      show("Choose Save Image in the menu to keep your card.", picture);
      try {
        await navigator.share({ files: [cardFile(card, slug)] });
      } catch (error) {
        const name = error instanceof DOMException ? error.name : "";
        // AbortError means the person closed the menu
        if (name === "NotAllowedError") show("Your card is ready. Press the button once more.", picture);
        else if (name !== "AbortError") show(hold, picture);
      }
    } else if (isInAppBrowser()) {
      show(`${hold} If nothing happens, take a screenshot of it.`, picture);
    } else {
      saveFile(card, cardFileName(card, slug));
      show(
        picture
          ? "Download started. If you cannot find it, press and hold the card below, then save the image."
          : "Download started. Look in your downloads folder.",
        picture
      );
    }
  }

  return (
    <div className="mt-3">
      <button
        type="button"
        onClick={download}
        aria-disabled={busy}
        className="inline-flex min-h-12 w-full max-w-sm items-center justify-center gap-2 border-2 border-[var(--pt-ink)] bg-[var(--pt-amber)] px-4 text-sm font-bold shadow-[3px_3px_0_var(--pt-ink)] transition-[transform,box-shadow] hover:translate-x-px hover:translate-y-px hover:shadow-[2px_2px_0_var(--pt-ink)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
      >
        <Download aria-hidden className="h-4.5 w-4.5" strokeWidth={2.5} />
        {busy ? "Making your card" : "Download card"}
      </button>
      <p role="status" className="mt-2 min-h-5 max-w-sm text-[13px] leading-relaxed text-[var(--pt-muted)]">
        {shown?.status}
      </p>
      {shown?.picture && (
        // eslint-disable-next-line @next/next/no-img-element -- made in the browser, nothing to optimize
        <img
          src={shown.picture}
          alt="Your finished card"
          width={1080}
          height={1350}
          className="mt-2 h-auto w-full max-w-sm border-2 border-[var(--pt-ink)] [-webkit-touch-callout:default]"
        />
      )}
    </div>
  );
}
