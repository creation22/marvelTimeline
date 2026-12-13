"use client";

/**
 * Support dialog (Buy Me a Coffee). Split out of PremiumNav and loaded on
 * demand, so it is not in every page's initial JavaScript.
 */
import { useEffect, useRef } from "react";
import { Coffee, X } from "lucide-react";

const SUPPORT_URL = "https://buymeacoffee.com/creation22";

export function SupportPopup({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);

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
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--pt-ink)]/70">
              Support the site
            </p>
            <h2 id="support-title" className="mt-1 font-display text-xl font-bold tracking-tight sm:text-2xl">
              Buy me a coffee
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
            If this timeline helps you, you can support it with a coffee. Thank you.
          </p>

          <a
            href={SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 border-2 border-[var(--pt-ink)] bg-[#ffdd00] px-4 py-3 text-[12px] font-bold uppercase tracking-wider text-[var(--pt-ink)] shadow-[3px_3px_0_var(--pt-ink)] transition-transform hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_var(--pt-ink)] sm:text-[13px]"
          >
            <Coffee className="h-4 w-4" strokeWidth={2.5} aria-hidden />
            Buy Me a Coffee
          </a>
        </div>
      </div>
    </div>
  );
}
