import type { ComponentPropsWithoutRef } from "react";
import { useSupport } from "@/lib/support";
import { cn } from "@/lib/utils";

/** Takeaway cup with a red sleeve. Taller than the tag, so it stands up out of it. */
export function CoffeeCup({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 60" fill="none" className={className} aria-hidden>
      <g className="pt-coffee-steam" stroke="var(--pt-ink)" strokeWidth="2.2" strokeLinecap="round">
        <path d="M15 12c-3-3 3-5 0-9" />
        <path d="M25 12c-3-3 3-5 0-9" />
      </g>
      <g stroke="var(--pt-ink)" strokeWidth="2.4" strokeLinejoin="round">
        <path d="M7 23h26l-3.4 35H10.4L7 23Z" fill="#fff" />
        <path d="M8 32h24l-1.6 17H9.6L8 32Z" fill="var(--pt-red)" />
        <path d="M10 16h20l1.5 4h-23L10 16Z" fill="#fff" />
        <path d="M5 19.5h30V24H5z" fill="#fff" />
      </g>
      <path
        d="m20 34.6 1.8 3.7 4.1.6-3 2.9.7 4-3.6-1.9-3.6 1.9.7-4-3-2.9 4.1-.6 1.8-3.7Z"
        fill="#fff"
      />
    </svg>
  );
}

/** Floating "Buy me a coffee" tag ("Just a thanks" in India). `compact` shows the cup alone, for pages with text at the edge. */
export function CoffeeTag({
  compact = false,
  className,
  ...props
}: { compact?: boolean } & Omit<ComponentPropsWithoutRef<"button">, "children" | "type">) {
  const { inIndia } = useSupport();

  return (
    <button
      type="button"
      aria-label={`${inIndia ? "Just a thanks" : "Buy me a coffee"}: keep this site alive`}
      className={cn(
        "pt-coffee-tag flex h-11 items-stretch border-2 border-[var(--pt-ink)] bg-[#ffdd00] text-left font-display text-[var(--pt-ink)] shadow-[3px_3px_0_var(--pt-ink)] sm:h-[52px] sm:shadow-[4px_4px_0_var(--pt-ink)]",
        className
      )}
      {...props}
    >
      <span className="relative w-10 shrink-0 bg-white sm:w-[52px]">
        <CoffeeCup className="pt-coffee-cup absolute bottom-0.5 left-1/2 -ml-[22px] h-[66px] w-11 sm:bottom-1 sm:-ml-[26px] sm:h-[78px] sm:w-[52px]" />
      </span>
      {!compact && (
        // Very small phones get the cup alone: the progress bar needs the room
        <span className="hidden flex-col justify-center border-l-2 border-dashed border-[var(--pt-ink)] px-2 min-[360px]:flex sm:px-3.5">
          <span className="text-[12px] font-bold leading-[1.1] tracking-tight sm:text-[17px] sm:leading-tight">
            {inIndia ? "Just a" : "Buy me"} <br className="sm:hidden" />
            {inIndia ? "thanks" : "a coffee"}
          </span>
          <span className="hidden text-[12px] font-medium leading-tight sm:block">Keep this site alive</span>
        </span>
      )}
    </button>
  );
}
