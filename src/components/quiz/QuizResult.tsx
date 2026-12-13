import type { RefObject } from "react";
import Link from "next/link";
import type { QuizHero } from "@/data/quiz";
import { ShareResult } from "./ShareResult";

export function QuizResult({
  hero,
  headingRef,
  owner,
  onOwnerChange,
  onRestart,
}: {
  hero: QuizHero;
  headingRef: RefObject<HTMLHeadingElement | null>;
  owner: string;
  onOwnerChange: (name: string) => void;
  onRestart: () => void;
}) {
  const textLink = "inline-flex min-h-11 items-center underline underline-offset-4";

  return (
    <div className="min-w-0 max-w-xl">
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="font-display text-[2.5rem] font-bold leading-[0.98] tracking-[-0.04em] text-balance outline-none sm:text-6xl"
      >
        You are {hero.heroName ?? hero.name}
      </h2>
      {hero.heroName && <p className="mt-2 text-sm text-[var(--pt-muted)]">{hero.name}</p>}
      <p className="mt-4 text-sm leading-relaxed sm:text-base">{hero.why}</p>

      <label className="mt-6 block font-display text-base font-bold" htmlFor="card-owner">
        Put your name on the card
      </label>
      <input
        id="card-owner"
        value={owner}
        onChange={(e) => onOwnerChange(e.target.value)}
        maxLength={20}
        autoComplete="nickname"
        className="mt-2 min-h-12 w-full max-w-sm border-2 border-[var(--pt-ink)] bg-white px-3.5 text-base"
      />

      <ShareResult hero={hero} />

      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-[13px] font-bold">
        <Link href={`/characters/${hero.slug}`} className={textLink}>
          About {hero.name}
        </Link>
        <Link href={hero.watchLink.href} className={textLink}>
          {hero.watchLink.label}
        </Link>
        <button type="button" onClick={onRestart} className={textLink}>
          Take it again
        </button>
      </div>
    </div>
  );
}
