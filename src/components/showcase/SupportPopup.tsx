"use client";

/**
 * Support dialog (Buy Me a Coffee, and UPI in India). Split out of PremiumNav and loaded on
 * demand, so it is not in every page's initial JavaScript.
 */
import { useEffect, useRef, useState } from "react";
import { Coffee, QrCode, X } from "lucide-react";
import { SITE_URL, SUPPORT_URL } from "@/lib/site";
import { markSupportClicked } from "@/lib/support-prompt";
import { getUpiLink } from "@/lib/upi";
import { CoffeeCup } from "./CoffeeTag";
import { CopyButton } from "./CopyButton";
import { UpiPanel } from "./UpiPanel";

export function SupportPopup({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  // null until they first open it, so coming back can put the focus on its button
  const [upiOpen, setUpiOpen] = useState<boolean | null>(null);
  // This popup never renders on the server, so the visitor's time zone can be read here
  const upiLink = getUpiLink();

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
      className="pt-popup fixed inset-0 z-[80] flex items-end justify-center bg-[var(--pt-ink)]/45 p-3 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="support-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="pt-popup-card w-full max-w-md border-2 border-[var(--pt-ink)] bg-[var(--pt-bg)] shadow-[6px_6px_0_var(--pt-ink)] sm:shadow-[8px_8px_0_var(--pt-ink)]">
        <div className="flex items-start justify-between gap-3 border-b-2 border-[var(--pt-ink)] bg-[#ffdd00] px-4 py-3 sm:px-5">
          <div>
            <h2 id="support-title" className="text-balance font-display text-xl font-bold tracking-tight sm:text-2xl">
              From one Marvel fan to another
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
          {upiOpen && upiLink ? (
            <UpiPanel link={upiLink} onBack={() => setUpiOpen(false)} />
          ) : (
            <>
              <div className="flex items-center gap-4 pb-1">
                <CoffeeCup className="h-[84px] w-14 shrink-0 sm:h-24 sm:w-16" />
                <div className="space-y-2 text-[13px] leading-relaxed sm:text-[14px]">
                  <p>
                    These stories mean a lot to me, so I made this site free for every fan. If it made your
                    marathon better, a coffee helps me keep it alive.
                  </p>
                  <p className="font-display text-[15px] font-bold text-[var(--pt-red)] sm:text-base">
                    I love you 3000.
                  </p>
                </div>
              </div>

              <a
                href={SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 border-2 border-[var(--pt-ink)] bg-[#ffdd00] px-4 py-3 text-[12px] font-bold uppercase tracking-wider text-[var(--pt-ink)] shadow-[3px_3px_0_var(--pt-ink)] transition-transform hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_var(--pt-ink)] sm:text-[13px]"
              >
                <Coffee className="h-4 w-4" strokeWidth={2.5} aria-hidden />
                Buy me a coffee
              </a>

              {upiLink && (
                <button
                  type="button"
                  autoFocus={upiOpen === false}
                  onClick={() => {
                    markSupportClicked();
                    setUpiOpen(true);
                  }}
                  className="flex w-full items-center justify-center gap-2 border-2 border-[var(--pt-ink)] bg-white px-4 py-3 text-[12px] font-bold uppercase tracking-wider text-[var(--pt-ink)] shadow-[3px_3px_0_var(--pt-ink)] transition-transform hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_var(--pt-ink)] sm:text-[13px]"
                >
                  <QrCode className="h-4 w-4" strokeWidth={2.5} aria-hidden />
                  Pay with UPI
                </button>
              )}

              <CopyButton text={SITE_URL} label="Or copy the link for a fellow fan" doneLabel="Link copied" />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
