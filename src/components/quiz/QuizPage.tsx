import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/site/JsonLd";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import type { QuizCharacter } from "@/data/quiz-characters";
import { characterThumb } from "@/lib/images";
import { QUIZ_CHARACTERS as characters } from "@/lib/quiz-characters";
import { breadcrumbs } from "@/lib/seo";
import { FriendNote } from "./FriendNote";
import { OldLinkNote } from "./OldLinkNote";
import { Quiz } from "./Quiz";

const h2 = "font-display text-xl font-bold tracking-tight sm:text-2xl";

/** The quiz page. `friend` is set when it was opened from somebody's shared result. */
export function QuizPage({ friend }: { friend?: QuizCharacter }) {
  return (
    <PageShell>
      <JsonLd data={breadcrumbs({ name: "Character quiz", path: "/quiz" })} />
      <PageIntro title="Which Marvel character are you?">
        <p>
          Answer ten questions and turn over your card. There are {characters.length} characters you could get, from the
          Avengers to the villains.
        </p>
      </PageIntro>

      {friend ? (
        <FriendNote character={friend} />
      ) : (
        // Reads the URL in the browser, so only this note is left out of the static HTML.
        <Suspense fallback={null}>
          <OldLinkNote characters={characters} />
        </Suspense>
      )}

      <Quiz characters={characters} />

      <section className="mt-14 sm:mt-20">
        <h2 className={h2}>Who you could get</h2>
        <ul className="mt-4 grid grid-cols-8 gap-1 sm:grid-cols-12 sm:gap-1.5 lg:[grid-template-columns:repeat(18,minmax(0,1fr))]">
          {characters.map(({ slug, name, color }) => (
            <li key={slug}>
              <Link
                href={`/characters/${slug}`}
                title={name}
                className="block aspect-square overflow-hidden border-2 border-[var(--pt-ink)]"
                style={{ background: color }}
              >
                <Image
                  src={characterThumb(slug)}
                  alt={name}
                  width={64}
                  height={64}
                  unoptimized
                  className="h-full w-full object-cover object-top transition-transform hover:scale-110"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 max-w-2xl sm:mt-12">
        <h2 className={h2}>How it works</h2>
        <p className="mt-2 text-[13px] leading-relaxed text-[var(--pt-muted)] sm:text-sm">
          Every answer says something about you: courage, brains, heart, humor, calm, loyalty, rebel or ambition. We
          compare your mix with the personality of each character, and the closest one is your result. The card shows your
          four strongest traits out of 10, where 5 is average. Your answers and your name stay on this page and are not
          saved.
        </p>
      </section>
    </PageShell>
  );
}
