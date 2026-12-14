"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { copyText } from "@/lib/clipboard";

/** Wide white button that copies `text` and says so for a moment. */
export function CopyButton({ text, label, doneLabel }: { text: string; label: string; doneLabel: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(t);
  }, [copied]);

  const Icon = copied ? Check : Copy;
  return (
    <>
      <button
        type="button"
        onClick={async () => {
          if (await copyText(text)) setCopied(true);
        }}
        className="flex w-full items-center justify-center gap-2 border-2 border-[var(--pt-ink)] bg-white px-4 py-3 text-[12px] font-bold text-[var(--pt-ink)] transition-colors hover:bg-[var(--pt-lime)] sm:text-[13px]"
      >
        <Icon className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
        {copied ? doneLabel : label}
      </button>
      <span role="status" className="sr-only">
        {copied ? doneLabel : ""}
      </span>
    </>
  );
}
