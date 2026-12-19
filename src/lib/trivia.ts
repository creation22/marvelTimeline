import { EXAM_MIX, TRIVIA, type TriviaQuestion } from "@/data/trivia";

export const EXAM_LENGTH = Object.values(EXAM_MIX).reduce((a, b) => a + b, 0);

export interface ExamQuestion extends TriviaQuestion {
  /** The four answers in the order shown */
  options: string[];
}

export interface Rank {
  /** Lowest score with this rank */
  from: number;
  title: string;
  line: string;
  color: string;
}

/** Highest first. Colors are the site's own. */
const RANKS: Rank[] = [
  { from: 10, title: "The Watcher", line: "You see everything. A perfect score.", color: "#c8ff00" },
  { from: 9, title: "Sorcerer Supreme", line: "One wrong answer in 14,000,605. Wong would be proud.", color: "#ffd400" },
  { from: 7, title: "Avenger", line: "Earth's mightiest fans. You know your MCU.", color: "#00c2a8" },
  { from: 5, title: "S.H.I.E.L.D. Agent", line: "Solid work, agent. A rewatch would get you promoted.", color: "#2466fb" },
  { from: 3, title: "S.H.I.E.L.D. Recruit", line: "You know the big moments. The details got you.", color: "#ff8a3d" },
  { from: 0, title: "Civilian", line: "These were the deep ones. Watch, then come back stronger.", color: "#e11d2e" },
];

export const SCORES = Array.from({ length: EXAM_LENGTH + 1 }, (_, i) => i);

export function rankFor(score: number): Rank {
  return RANKS.find((rank) => score >= rank.from) ?? RANKS[RANKS.length - 1];
}

/** "/trivia/7" style addresses only exist for whole scores 0 to 10. */
export function parseScore(text: string): number | null {
  const score = Number(text);
  return /^\d{1,2}$/.test(text) && SCORES.includes(score) ? score : null;
}

function shuffle<T>(list: T[], random: () => number): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** A fresh exam: EXAM_MIX questions from each level, easiest first, answers shuffled. */
export function drawExam(random: () => number = Math.random): ExamQuestion[] {
  return ([1, 2, 3] as const).flatMap((level) =>
    shuffle(
      TRIVIA.filter((q) => q.level === level),
      random
    )
      .slice(0, EXAM_MIX[level])
      .map((q) => ({ ...q, options: shuffle([q.a, ...q.wrong], random) }))
  );
}
