"use client";

import { Check, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { EXAM_MIX } from "@/data/trivia";
import { drawExam, EXAM_LENGTH, rankFor, type ExamQuestion } from "@/lib/trivia";
import { cn } from "@/lib/utils";
import { TriviaResult } from "./TriviaResult";

const LEVEL_NAME = { 1: "Fan", 2: "Hard", 3: "Expert" } as const;
const LEVEL_COLOR = { 1: "#c8ff00", 2: "#ffd400", 3: "#e11d2e" } as const;
const LETTERS = ["A", "B", "C", "D"];

const BIG_BUTTON =
  "inline-flex min-h-12 items-center justify-center gap-2 border-2 border-[var(--pt-ink)] px-5 font-display text-base font-bold shadow-[3px_3px_0_var(--pt-ink)] transition-[transform,box-shadow] hover:translate-x-px hover:translate-y-px hover:shadow-[2px_2px_0_var(--pt-ink)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none";

/**
 * The 10-question exam. Questions are drawn in the browser when the exam starts, so every
 * try is different and the page itself stays static. `friendScore` comes from a shared link.
 */
export function TriviaExam({ friendScore }: { friendScore?: number }) {
  const [exam, setExam] = useState<ExamQuestion[] | null>(null);
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState<string[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const moveFocus = useRef(false);

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    headingRef.current?.focus({ preventScroll: true });
    const panel = panelRef.current;
    // 80px clears the sticky header
    if (panel && panel.getBoundingClientRect().top < 80) panel.scrollIntoView({ block: "start" });
  }, [exam, step]);

  function start() {
    moveFocus.current = true;
    setExam(drawExam());
    setPicks([]);
    setStep(0);
  }

  function pick(option: string) {
    if (picks[step] !== undefined) return;
    setPicks((now) => {
      const next = [...now];
      next[step] = option;
      return next;
    });
    // The answer buttons lock, so hand focus to the next step
    requestAnimationFrame(() => nextRef.current?.focus({ preventScroll: true }));
  }

  function next() {
    moveFocus.current = true;
    setStep((s) => s + 1);
  }

  if (!exam) {
    const friend = friendScore !== undefined ? rankFor(friendScore) : null;
    return (
      <div ref={panelRef} className="pt-hard max-w-2xl scroll-mt-20 p-5 sm:p-7">
        {friend && (
          <p
            className="mb-5 w-fit border-2 border-[var(--pt-ink)] px-3 py-2 text-[13px] font-semibold sm:text-sm"
            style={{ background: friend.color }}
          >
            Your friend scored {friendScore}/{EXAM_LENGTH} ({friend.title}). Can you beat that?
          </p>
        )}
        <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Ready for the exam?</h2>
        <ul className="mt-4 space-y-1.5 text-[13px] leading-relaxed sm:text-sm">
          <li>
            <strong>{EXAM_LENGTH} questions</strong>, picked from 100: {EXAM_MIX[1]} fan, {EXAM_MIX[2]} hard and{" "}
            {EXAM_MIX[3]} expert.
          </li>
          <li>No time limit. You see the right answer after each question.</li>
          <li>Every try asks different questions, so you can take it again.</li>
        </ul>
        <button type="button" onClick={start} className={cn(BIG_BUTTON, "mt-6 bg-[var(--pt-lime)]")}>
          Start the exam
        </button>
      </div>
    );
  }

  if (step >= exam.length) {
    return (
      <div ref={panelRef} className="scroll-mt-20">
        <TriviaResult exam={exam} picks={picks} headingRef={headingRef} onRestart={start} />
      </div>
    );
  }

  const question = exam[step];
  const picked = picks[step];
  const answered = picked !== undefined;
  const right = picked === question.a;
  const score = picks.filter((p, i) => p === exam[i].a).length;
  const last = step === exam.length - 1;

  return (
    <div ref={panelRef} className="max-w-2xl scroll-mt-20">
      <div className="mb-4 flex items-center justify-between gap-3 text-[12px] font-bold uppercase tracking-wider sm:text-[13px]">
        <span>
          Question {step + 1} of {exam.length}
        </span>
        <span aria-label={`Score so far: ${score}`}>Score {score}</span>
      </div>
      <div
        className="mb-6 flex h-3 border-2 border-[var(--pt-ink)] bg-white"
        role="progressbar"
        aria-label="Exam progress"
        aria-valuemin={0}
        aria-valuemax={exam.length}
        aria-valuenow={step + (answered ? 1 : 0)}
      >
        <div
          className="bg-[var(--pt-ink)] transition-[width] duration-300"
          style={{ width: `${((step + (answered ? 1 : 0)) / exam.length) * 100}%` }}
        />
      </div>

      <div className="pt-hard p-5 sm:p-7">
        <span
          className="inline-block border-2 border-[var(--pt-ink)] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider"
          style={{ background: LEVEL_COLOR[question.level], color: question.level === 3 ? "#fff" : undefined }}
        >
          {LEVEL_NAME[question.level]}
        </span>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mt-3 font-display text-xl font-bold leading-snug tracking-tight outline-none sm:text-2xl"
        >
          {question.q}
        </h2>

        <ul className="mt-5 grid gap-2.5">
          {question.options.map((option, i) => {
            const isAnswer = option === question.a;
            const isPicked = option === picked;
            return (
              <li key={option}>
                <button
                  type="button"
                  onClick={() => pick(option)}
                  disabled={answered}
                  aria-pressed={isPicked}
                  className={cn(
                    "flex min-h-12 w-full items-center gap-3 border-2 border-[var(--pt-ink)] bg-white px-3 py-2.5 text-left text-[14px] font-semibold leading-snug transition-colors sm:text-[15px]",
                    !answered && "hover:bg-[var(--pt-lime)]/40",
                    answered && isAnswer && "bg-[var(--pt-lime)]",
                    answered && isPicked && !isAnswer && "bg-[var(--pt-red)] text-white",
                    answered && !isAnswer && !isPicked && "opacity-60"
                  )}
                >
                  <span
                    aria-hidden
                    className="flex h-7 w-7 shrink-0 items-center justify-center border-2 border-current text-[12px] font-bold"
                  >
                    {answered && isAnswer ? (
                      <Check className="h-4 w-4" strokeWidth={3} />
                    ) : answered && isPicked ? (
                      <X className="h-4 w-4" strokeWidth={3} />
                    ) : (
                      LETTERS[i]
                    )}
                  </span>
                  <span>{option}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {answered && (
          <div
            role="status"
            className="mt-5 border-2 border-[var(--pt-ink)] p-4 text-[13px] leading-relaxed sm:text-sm"
            style={{ background: right ? "color-mix(in srgb, #c8ff00 25%, white)" : "color-mix(in srgb, #e11d2e 10%, white)" }}
          >
            <p className="font-display text-base font-bold">
              {right ? "Right!" : `Not quite. It's ${question.a}.`}
            </p>
            <p className="mt-1">{question.fact}</p>
          </div>
        )}

        {answered && (
          <button ref={nextRef} type="button" onClick={next} className={cn(BIG_BUTTON, "mt-5 bg-[var(--pt-amber)]")}>
            {last ? "See my score" : "Next question"}
          </button>
        )}
      </div>
    </div>
  );
}
