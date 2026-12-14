"use client";

import { ArrowLeft, Smartphone } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

/** The UPI side of the support popup: a QR code, and on phones a button to the app. */
export function UpiPanel({ link, onBack }: { link: string; onBack: () => void }) {
  const onPhone = window.matchMedia("(pointer: coarse)").matches;

  return (
    <>
      <div className="flex flex-col items-center gap-3 pb-1 text-center">
        <div className="border-2 border-[var(--pt-ink)] bg-white p-3 shadow-[3px_3px_0_var(--pt-ink)]">
          <QRCodeSVG value={link} size={184} level="M" fgColor="#1a1a1a" title="UPI QR code" />
        </div>
        <p className="text-balance text-[13px] leading-relaxed sm:text-[14px]">
          {onPhone
            ? "Open your UPI app, or save a screenshot of this code and scan it there. Any amount helps."
            : "Scan with GPay, PhonePe, Paytm or any UPI app. Any amount helps."}
        </p>
      </div>

      {onPhone && (
        <a
          href={link}
          className="flex w-full items-center justify-center gap-2 border-2 border-[var(--pt-ink)] bg-[#ffdd00] px-4 py-3 text-[12px] font-bold uppercase tracking-wider text-[var(--pt-ink)] shadow-[3px_3px_0_var(--pt-ink)]"
        >
          <Smartphone className="h-4 w-4" strokeWidth={2.5} aria-hidden />
          Open UPI app
        </a>
      )}
      <button
        type="button"
        // The button that opened this is gone, so keep the keyboard inside the popup
        autoFocus
        onClick={onBack}
        className="pt-tap inline-flex items-center gap-1.5 px-1 py-1 text-[12px] font-bold underline-offset-4 hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
        Back
      </button>
    </>
  );
}
