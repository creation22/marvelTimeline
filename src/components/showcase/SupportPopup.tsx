"use client";

/**
 * Support dialog (Buy Me a Coffee). Split out of PremiumNav and loaded on
 * demand, so it is not in every page's initial JavaScript.
 */
import { useEffect, useRef, useState } from "react";
import { Check, Coffee, Copy, X } from "lucide-react";
import { copyText } from "@/lib/clipboard";
import { SITE_URL, SUPPORT_URL } from "@/lib/site";

export function SupportPopup({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(t);
  }, [copied]);

  useEffect(() => {
    if (!open) return;
    const controls = () => [...(dialogRef.current?.querySelectorAll<HTMLElement>("a[href], button") ?? [])];
    controls()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab") return;
      // Keep Tab inside the dialog
      const all = controls();
      const edge = e.shiftKey ? all[0] : all[all.length - 1];
      if (document.activeElement === edge || !dialogRef.current?.contains(document.activeElement)) {
        e.preventDefault();
        (e.shiftKey ? all[all.length - 1] : all[0])?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-[80] flex items-end justify-center bg-[var(--pt-ink)]/45 p-3 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="support-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md border-2 border-[var(--pt-ink)] bg-[var(--pt-bg)] shadow-[6px_6px_0_var(--pt-ink)] sm:shadow-[8px_8px_0_var(--pt-ink)]">
        <div className="flex items-start justify-between gap-3 border-b-2 border-[var(--pt-ink)] bg-[#ffdd00] px-4 py-3 sm:px-5">
          <div>
            <h2 id="support-title" className="font-display text-xl font-bold tracking-tight sm:text-2xl">
              Keep this free site alive
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close support options"
            className="border-2 border-[var(--pt-ink)] bg-white p-1.5 shadow-[2px_2px_0_var(--pt-ink)] transition-transform hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_var(--pt-ink)]"
          >
            <X className="h-4 w-4" strokeWidth={2.5} />
          </button>
        </div>

        <div className="space-y-3 p-4 sm:p-5">
          <p className="text-[12px] leading-relaxed text-[var(--pt-muted)] sm:text-[13px]">
            Everything here is free, with no account needed. If it helped you, a coffee helps pay to keep it
            online.
          </p>

          <a
            href={SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 border-2 border-[var(--pt-ink)] bg-[#ffdd00] px-4 py-3 text-[12px] font-bold uppercase tracking-wider text-[var(--pt-ink)] shadow-[3px_3px_0_var(--pt-ink)] transition-transform hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_var(--pt-ink)] sm:text-[13px]"
          >
            <Coffee className="h-4 w-4" strokeWidth={2.5} aria-hidden />
            Buy me a coffee
          </a>

          <button
            type="button"
            onClick={async () => {
              if (await copyText(SITE_URL)) setCopied(true);
            }}
            className="flex w-full items-center justify-center gap-2 border-2 border-[var(--pt-ink)] bg-white px-4 py-3 text-[12px] font-bold text-[var(--pt-ink)] transition-colors hover:bg-[var(--pt-lime)] sm:text-[13px]"
          >
            {copied ? (
              <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
            ) : (
              <Copy className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
            )}
            {copied ? "Link copied" : "Or share the link"}
          </button>
        </div>
        <span role="status" className="sr-only">
          {copied ? "Link copied" : ""}
        </span>
      </div>
    </div>
  );
}
