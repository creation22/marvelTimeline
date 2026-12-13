"use client";

import { Download } from "lucide-react";
import { useRef, useState } from "react";
import type { CardResult } from "./QuizCard";
import { TRAIT_LOOKS } from "./traits";

/** Makes the picture in the browser, so the name on the card never leaves the device. */
export function DownloadCard({ result, owner }: { result: CardResult; owner: string }) {
  const iconsRef = useRef<HTMLSpanElement>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  async function download() {
    if (busy || !iconsRef.current) return;
    setBusy(true);
    setStatus("");
    try {
      const { drawCardImage } = await import("./card-image");
      const blob = await drawCardImage(result, owner, [...iconsRef.current.querySelectorAll("svg")]);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${result.character.slug}-card.jpg`;
      document.body.append(link);
      link.click();
      link.remove();
      // Some phones read the file only after the person says yes to the download
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      setStatus("Card downloaded");
    } catch {
      setStatus("Could not make the picture. Check your connection and try again.");
    } finally {
      setBusy(false);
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
      <p role="status" className="mt-2 min-h-5 text-[12px] text-[var(--pt-muted)]">
        {status}
      </p>
      {/* The picture is drawn with these */}
      <span ref={iconsRef} hidden>
        {result.levels.slice(0, 4).map(({ trait }) => {
          const { Icon } = TRAIT_LOOKS[trait];
          return <Icon key={trait} strokeWidth={2.5} />;
        })}
      </span>
    </div>
  );
}
