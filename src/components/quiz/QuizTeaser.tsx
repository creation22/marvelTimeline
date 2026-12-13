import Image from "next/image";
import Link from "next/link";
import { characterThumb } from "@/lib/images";
import { cn } from "@/lib/utils";

const CARD =
  "absolute inset-y-0 left-1/2 -ml-[23px] w-[46px] overflow-hidden rounded-[5px] border-2 border-[var(--pt-ink)] bg-white transition-transform duration-200 ease-out motion-reduce:transition-none";

/** Home page link to the quiz: two heroes with a face-down card between them */
export function QuizTeaser({ className }: { className?: string }) {
  return (
    <Link
      href="/quiz"
      className={cn(
        "group flex items-center gap-4 border-2 border-[var(--pt-ink)] bg-[repeating-conic-gradient(from_5deg_at_50%_30%,#c8ff00_0_10deg,#b4ea00_10deg_20deg)] p-4 text-[var(--pt-ink)] shadow-[4px_4px_0_var(--pt-ink)] transition-[transform,box-shadow] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_var(--pt-ink)]",
        className
      )}
    >
      <span aria-hidden className="relative block h-16 w-[108px] shrink-0">
        {(["thor", "tony-stark"] as const).map((slug, i) => (
          <span
            key={slug}
            className={cn(
              CARD,
              i === 0
                ? "-translate-x-7 -rotate-12 group-hover:-translate-x-8 group-hover:-rotate-[18deg]"
                : "translate-x-7 rotate-12 group-hover:translate-x-8 group-hover:rotate-[18deg]"
            )}
          >
            <Image
              src={characterThumb(slug)}
              alt=""
              width={46}
              height={64}
              unoptimized
              loading="eager"
              className="h-full w-full object-cover object-top"
            />
          </span>
        ))}
        <span className={cn(CARD, "flex items-center justify-center font-display text-4xl font-bold group-hover:-translate-y-1")}>
          ?
        </span>
      </span>
      <span className="min-w-0">
        <span className="block font-display text-lg font-bold leading-[1.1] tracking-[-0.02em] text-balance">
          Check which Avenger character you are
        </span>
        <span className="mt-1.5 block text-[12px] font-bold underline underline-offset-4">Take the quiz</span>
      </span>
    </Link>
  );
}
