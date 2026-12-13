"use client";

import { useEffect, useRef, useState } from "react";
import { QUIZ_HEROES, QUIZ_QUESTIONS } from "@/data/quiz";
import { getQuizResult } from "@/lib/quiz";
import { cn } from "@/lib/utils";
import { QuizResult } from "./QuizResult";

const TOTAL = QUIZ_QUESTIONS.length;

export function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);

  // The button that was pressed is gone after each step, so send focus to the new heading.
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    headingRef.current?.focus({ preventScroll: true });
    const panel = panelRef.current;
    // 80px is scroll-mt-20, which clears the sticky header.
    if (panel && panel.getBoundingClientRect().top < 80) panel.scrollIntoView({ block: "start" });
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

  const finished = step === TOTAL;
  const resultSlug = finished ? getQuizResult(QUIZ_QUESTIONS, answers) : null;
  const result = QUIZ_HEROES.find((h) => h.slug === resultSlug);
  const current = QUIZ_QUESTIONS[step];

  return (
    <div ref={panelRef} className="pt-hard max-w-3xl scroll-mt-20 p-4 sm:p-6">
      {result ? (
        <QuizResult hero={result} headingRef={headingRef} onRestart={restart} />
      ) : (
        <>
          <p id="quiz-progress" className="text-[13px] font-bold">
            {step + 1} of {TOTAL}
          </p>
          <div aria-hidden className="mt-2 h-2.5 border-2 border-[var(--pt-ink)] bg-white">
            <div className="h-full bg-[var(--pt-ink)]" style={{ width: `${((step + 1) / TOTAL) * 100}%` }} />
          </div>

          <h2
            id="quiz-question"
            ref={headingRef}
            tabIndex={-1}
            aria-describedby="quiz-progress"
            className="mt-5 font-display text-xl font-bold leading-snug tracking-tight outline-none sm:text-2xl"
          >
            {current.question}
          </h2>

          <div role="group" aria-labelledby="quiz-question" className="mt-4 grid gap-3">
            {current.answers.map((answer, i) => {
              const selected = answers[step] === i;
              return (
                <button
                  key={answer.text}
                  type="button"
                  aria-pressed={selected}
                  onClick={(e) => {
                    // The second half of a double click lands on the next question: do not answer that too
                    if (e.detail < 2) choose(i);
                  }}
                  className={cn(
                    "min-h-12 border-2 border-[var(--pt-ink)] bg-white px-3.5 py-3 text-left text-[13px] leading-relaxed hover:bg-[var(--pt-amber)] sm:text-sm",
                    selected && "bg-[var(--pt-lime)]"
                  )}
                >
                  {answer.text}
                </button>
              );
            })}
          </div>

          {step > 0 && (
            <button
              type="button"
              onClick={() => goTo(step - 1)}
              className="mt-4 min-h-11 border-2 border-[var(--pt-ink)] bg-white px-4 text-[13px] font-bold hover:bg-[var(--pt-amber)]"
            >
              Back
            </button>
          )}
        </>
      )}
    </div>
  );
}
