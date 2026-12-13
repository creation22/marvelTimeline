"use client";

import { useEffect, useRef, useState } from "react";
import { QUIZ_QUESTIONS } from "@/data/quiz";
import type { QuizCharacter } from "@/data/quiz-characters";
import { getMainTrait, getTraitLevels, rankCharacters } from "@/lib/quiz";
import { cn } from "@/lib/utils";
import { QuizCard, type CardResult } from "./QuizCard";
import { QuizResult } from "./QuizResult";
import styles from "./quiz-card.module.css";
import { TRAIT_LOOKS } from "./traits";

const TOTAL = QUIZ_QUESTIONS.length;

export function Quiz({ characters }: { characters: QuizCharacter[] }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [owner, setOwner] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);

  // The button that was pressed is gone after each step, so send focus to the new heading.
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    headingRef.current?.focus({ preventScroll: true });
    const panel = panelRef.current;
    // 80px is scroll-mt-20, which clears the sticky header. The finished card always comes into view.
    if (panel && (step === TOTAL || panel.getBoundingClientRect().top < 80)) panel.scrollIntoView({ block: "start" });
  }, [step]);

  function goTo(next: number) {
    moveFocus.current = true;
    setStep(next);
  }

  function choose(index: number) {
    setAnswers((prev) => {
      const next = [...prev];
      next[step] = index;
      return next;
    });
    goTo(step + 1);
  }

  function restart() {
    setAnswers([]);
    goTo(0);
  }

  const stamps = answers.map((answer, i) => getMainTrait(QUIZ_QUESTIONS[i].answers[answer]));
  const [best, ...others] = step === TOTAL ? rankCharacters(characters, answers) : [];
  const result: CardResult | undefined = best && {
    ...best,
    levels: getTraitLevels(answers),
    number: characters.indexOf(best.character) + 1,
    total: characters.length,
  };
  const current = QUIZ_QUESTIONS[step];

  return (
    <div
      ref={panelRef}
      className="grid scroll-mt-20 items-start gap-8 md:grid-cols-[minmax(0,1fr)_17rem] lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-14"
    >
      {result ? (
        <QuizResult
          character={result.character}
          others={others.slice(0, 3)}
          headingRef={headingRef}
          owner={owner}
          onOwnerChange={setOwner}
          onRestart={restart}
        />
      ) : (
        <div>
          <div className="flex items-center gap-3">
            <p id="quiz-progress" className="shrink-0 font-display text-base font-bold tabular-nums">
              {step + 1} of {TOTAL}
            </p>
            <div aria-hidden className="flex flex-1 gap-1">
              {QUIZ_QUESTIONS.map((q, i) => (
                <span
                  key={q.question}
                  className={cn("h-3.5 flex-1 border-2 border-[var(--pt-ink)] bg-white", i === step && "bg-[var(--pt-ink)]")}
                  style={i !== step && stamps[i] ? { background: TRAIT_LOOKS[stamps[i]].color } : undefined}
                />
              ))}
            </div>
          </div>

          <div key={step} className={styles.step}>
            <h2
              id="quiz-question"
              ref={headingRef}
              tabIndex={-1}
              aria-describedby="quiz-progress"
              className="mt-6 font-display text-[1.6rem] font-bold leading-[1.12] tracking-[-0.025em] text-balance outline-none sm:text-4xl lg:min-h-[2.24em]"
            >
              {current.question}
            </h2>

            <div role="group" aria-labelledby="quiz-question" className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4">
              {current.answers.map((answer, i) => (
                <button
                  key={answer.text}
                  type="button"
                  aria-pressed={answers[step] === i}
                  onClick={(e) => {
                    // The second half of a double click lands on the next question: do not answer that too
                    if (e.detail < 2) choose(i);
                  }}
                  className={cn(
                    "flex min-h-16 items-center border-2 border-[var(--pt-ink)] bg-white px-4 py-3.5 text-left font-display text-base font-medium leading-snug shadow-[3px_3px_0_var(--pt-ink)] transition-[transform,box-shadow] hover:bg-[var(--pt-amber)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none sm:min-h-28 sm:p-5 sm:text-lg",
                    answers[step] === i && "bg-[var(--pt-lime)]"
                  )}
                >
                  {answer.text}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => goTo(step - 1)}
            className={cn("mt-4 min-h-11 text-[13px] font-bold underline underline-offset-4", step === 0 && "invisible")}
          >
            Back
          </button>
        </div>
      )}

      {/* On a phone the card only appears for the reveal, above the text. */}
      <div className={cn("pr-2", result ? "max-md:order-first" : "hidden md:block")}>
        <QuizCard stamps={stamps} result={result} owner={owner.trim()} />
      </div>
    </div>
  );
}
