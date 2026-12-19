"use client";

import { Check, X } from "lucide-react";
import type { RefObject } from "react";
import { textOn } from "@/components/lore/lore-colors";
import { DownloadCard } from "@/components/quiz/DownloadCard";
import { rankFor, type ExamQuestion } from "@/lib/trivia";
import { TriviaShare } from "./TriviaShare";

/** One fetcher per score, so the same score keeps the same function (DownloadCard keys its state by it) */
const getters = new Map<number, () => Promise<Blob>>();

function cardGetter(score: number) {
  let getter = getters.get(score);
  if (!getter) {
    // The card for each score is made once at build time, so it only has to be fetched
    getter = () =>
      fetch(`/trivia/${score}/card.png`).then((res) => {
        if (!res.ok) throw new Error(`card ${res.status}`);
        return res.blob();
      });
    getters.set(score, getter);
  }
  return getter;
}

export function TriviaResult({
  exam,
  picks,
  headingRef,
  onRestart,
}: {
  exam: ExamQuestion[];
  picks: string[];
  headingRef: RefObject<HTMLHeadingElement | null>;
  onRestart: () => void;
}) {
  const score = picks.filter((p, i) => p === exam[i].a).length;
  const rank = rankFor(score);
  const getPicture = cardGetter(score);

  return (
    <div className="grid max-w-5xl gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
      <div className="min-w-0">
        <p className="text-[12px] font-bold uppercase tracking-wider sm:text-[13px]">Your score</p>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mt-1 font-display text-6xl font-bold leading-none tracking-[-0.04em] outline-none sm:text-7xl"
        >
          {score}/{exam.length}
        </h2>
        <p
          className="mt-4 w-fit border-2 border-[var(--pt-ink)] px-3 py-1.5 font-display text-2xl font-bold sm:text-3xl"
          style={{ background: rank.color, color: textOn(rank.color) }}
        >
          {rank.title}
        </p>
        <p className="mt-3 text-sm leading-relaxed sm:text-base">{rank.line}</p>

        {/* eslint-disable-next-line @next/next/no-img-element -- made at build time, already sized */}
        <img
          src={`/trivia/${score}/card.png`}
          alt={`Card: ${score} out of ${exam.length}, ${rank.title}`}
          width={1200}
          height={630}
          className="mt-6 h-auto w-full max-w-md border-2 border-[var(--pt-ink)] shadow-[4px_4px_0_var(--pt-ink)]"
        />
        <DownloadCard slug={`marvel-exam-${score}`} getPicture={getPicture} />
        <TriviaShare score={score} total={exam.length} rank={rank.title} getPicture={getPicture} />
        <button
          type="button"
          onClick={onRestart}
          className="mt-2 inline-flex min-h-12 items-center border-2 border-[var(--pt-ink)] bg-[var(--pt-lime)] px-5 font-display text-base font-bold shadow-[3px_3px_0_var(--pt-ink)] hover:translate-x-px hover:translate-y-px hover:shadow-[2px_2px_0_var(--pt-ink)]"
        >
          Take a new exam
        </button>
      </div>

      <section aria-labelledby="review-title" className="min-w-0">
        <h3 id="review-title" className="font-display text-xl font-bold tracking-tight">
          Your answers
        </h3>
        <ol className="mt-3 space-y-2.5">
          {exam.map((question, i) => {
            const right = picks[i] === question.a;
            return (
              <li key={question.id} className="border-2 border-[var(--pt-ink)] bg-white p-3 text-[13px] leading-relaxed">
                <p className="flex gap-2 font-semibold">
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 border-[var(--pt-ink)]"
                    style={{ background: right ? "#c8ff00" : "#e11d2e", color: right ? undefined : "#fff" }}
                  >
                    {right ? <Check className="h-3 w-3" strokeWidth={3.5} /> : <X className="h-3 w-3" strokeWidth={3.5} />}
                    <span className="sr-only">{right ? "Right" : "Wrong"}</span>
                  </span>
                  {question.q}
                </p>
                <p className="mt-1 pl-7">
                  {right ? (
                    <>You said {question.a}.</>
                  ) : (
                    <>
                      You said {picks[i]}. The answer is <strong>{question.a}</strong>.
                    </>
                  )}
                </p>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
