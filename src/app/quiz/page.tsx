import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { FriendNote } from "@/components/quiz/FriendNote";
import { Quiz } from "@/components/quiz/Quiz";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { QUIZ_HEROES } from "@/data/quiz";
import { characterThumb } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Which Avenger Are You? Quiz",
  description:
    "Eight quick questions about everyday choices. Find out if you are most like Iron Man, Captain America, Thor, Hulk, Black Widow, Hawkeye, Spider-Man or Scarlet Witch.",
  path: "/quiz",
});

const h2 = "font-display text-xl font-bold tracking-tight sm:text-2xl";

export default function QuizPage() {
  return (
    <PageShell>
      <PageIntro title="Which Avenger are you?">
        <p>Answer eight everyday questions. The last one turns your card over.</p>
      </PageIntro>

      {/* Reads the URL in the browser, so only this note is left out of the static HTML. */}
      <Suspense fallback={null}>
        <FriendNote />
      </Suspense>

      <Quiz />

      <section className="mt-14 sm:mt-20">
        <h2 className={h2}>Who you could get</h2>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {QUIZ_HEROES.map((hero) => (
            <li key={hero.slug}>
              <Link
                href={`/characters/${hero.slug}`}
                className="flex min-h-16 items-center gap-3 border-2 border-[var(--pt-ink)] p-2 hover:underline"
                style={{ background: hero.color }}
              >
                <Image
                  src={characterThumb(hero.slug)}
                  alt=""
                  width={48}
                  height={48}
                  unoptimized
                  className="h-12 w-12 shrink-0 border-2 border-[var(--pt-ink)] object-cover object-top"
                />
                <span className="min-w-0 font-display text-sm font-bold leading-tight sm:text-base">
                  {hero.heroName ?? hero.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 max-w-2xl sm:mt-12">
        <h2 className={h2}>How it works</h2>
        <p className="mt-2 text-[13px] leading-relaxed text-[var(--pt-muted)] sm:text-sm">
          Each answer gives two points to one Avenger and one point to another. The highest score is your result, and the
          card shows your top three. If there is a tie, your latest answers decide it. Your answers and your name stay on
          this page and are not saved.
        </p>
      </section>
    </PageShell>
  );
}
