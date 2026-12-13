import type { RefObject } from "react";
import Link from "next/link";
import { SafeNeoImage } from "@/components/showcase/SafeNeoImage";
import type { QuizHero } from "@/data/quiz";
import { characterHero } from "@/lib/images";
import { ShareResult } from "./ShareResult";

export function QuizResult({
  hero,
  headingRef,
  onRestart,
}: {
  hero: QuizHero;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onRestart: () => void;
}) {
  const linkClass =
    "inline-flex min-h-11 items-center border-2 border-[var(--pt-ink)] px-4 py-2 text-[13px] font-bold hover:bg-[var(--pt-amber)]";

  return (
    <div className="grid gap-5 sm:grid-cols-[220px_1fr] sm:gap-6">
      <div className="relative aspect-[3/4] w-full max-w-[150px] overflow-hidden border-2 border-[var(--pt-ink)] bg-[var(--pt-ink)]/5 sm:max-w-none">
        <SafeNeoImage src={characterHero(hero.slug)} alt={hero.name} fill sizes="220px" className="object-cover object-top" />
      </div>

      <div className="min-w-0">
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="font-display text-3xl font-bold leading-tight tracking-tight outline-none sm:text-4xl"
        >
          You are {hero.name}
        </h2>
        {hero.heroName && <p className="mt-1 text-[13px] text-[var(--pt-muted)]">{hero.heroName}</p>}
        <p className="mt-4 text-[13px] leading-relaxed sm:text-sm">{hero.why}</p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link href={`/characters/${hero.slug}`} className={`${linkClass} bg-[var(--pt-lime)]`}>
            About {hero.name}
          </Link>
          <Link href={hero.watchLink.href} className={`${linkClass} bg-white`}>
            {hero.watchLink.label}
          </Link>
        </div>

        <ShareResult hero={hero} />

        <button type="button" onClick={onRestart} className="mt-4 min-h-11 text-[13px] font-bold underline underline-offset-4">
          Take it again
        </button>
      </div>
    </div>
  );
}
