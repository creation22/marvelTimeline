import Link from "next/link";
import { JsonLd } from "@/components/site/JsonLd";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { TRIVIA, TRIVIA_SPOILERS_UP_TO } from "@/data/trivia";
import { breadcrumbs } from "@/lib/seo";
import { EXAM_LENGTH } from "@/lib/trivia";
import { TriviaExam } from "./TriviaExam";

const LINK = "underline underline-offset-4";

/** The exam page. `friendScore` is set when it was opened from somebody's shared result. */
export function TriviaPage({ friendScore }: { friendScore?: number }) {
  return (
    <PageShell>
      <JsonLd data={breadcrumbs({ name: "Marvel exam", path: "/trivia" })} />
      <PageIntro title="The Marvel exam">
        <p>
          {EXAM_LENGTH} questions from a bank of {TRIVIA.length} deep MCU trivia questions. Most fans pass the first two.
          Very few get all {EXAM_LENGTH}.
        </p>
        <p className="mt-2 font-semibold text-[var(--pt-ink)]">
          Spoilers: questions cover films and shows up to {TRIVIA_SPOILERS_UP_TO}.
        </p>
      </PageIntro>

      <TriviaExam friendScore={friendScore} />

      <section className="mt-14 max-w-2xl text-[13px] leading-relaxed text-[var(--pt-muted)] sm:mt-16 sm:text-sm">
        <h2 className="font-display text-xl font-bold tracking-tight text-[var(--pt-ink)] sm:text-2xl">How it works</h2>
        <p className="mt-2">
          Each exam picks 2 fan questions, 4 hard ones and 4 expert ones at random, so no two exams are the same. Your
          answers stay in your browser and are not saved. Want to brush up first? Follow the{" "}
          <Link href="/" className={LINK}>
            MCU timeline
          </Link>{" "}
          or take the{" "}
          <Link href="/quiz" className={LINK}>
            character quiz
          </Link>
          .
        </p>
      </section>
    </PageShell>
  );
}
