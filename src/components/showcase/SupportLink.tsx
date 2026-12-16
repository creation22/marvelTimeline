"use client";

import { Coffee, Heart } from "lucide-react";
import { useSupport } from "@/lib/support";
import { cn } from "@/lib/utils";

/** The button out to Buy Me a Coffee, or to Just a Thanks for visitors in India. */
export function SupportLink({ className }: { className?: string }) {
  const { url, inIndia } = useSupport();
  const Icon = inIndia ? Heart : Coffee;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "items-center gap-2 border-2 border-[var(--pt-ink)] px-4 py-3 text-[12px] font-bold uppercase tracking-wider text-[var(--pt-ink)] shadow-[3px_3px_0_var(--pt-ink)] transition-transform hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_var(--pt-ink)] sm:text-[13px]",
        className
      )}
    >
      <Icon className="h-4 w-4" strokeWidth={2.5} aria-hidden />
      {inIndia ? "Just a thanks" : "Buy me a coffee"}
    </a>
  );
}

/** "a coffee", or what to call it for visitors in India. For use inside a sentence. */
export function SupportGift() {
  return useSupport().inIndia ? "a small thanks by UPI" : "a coffee";
}
