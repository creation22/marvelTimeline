import type { HeroSlug, QuizAnswer, QuizQuestion } from "@/data/quiz";

export interface QuizScore {
  slug: HeroSlug;
  points: number;
}

const pickedPoints = (questions: QuizQuestion[], answers: number[]) =>
  answers.map((answer, i) => questions[i].answers[answer].points);

function addUp(picked: QuizAnswer["points"][]): Map<HeroSlug, number> {
  const totals = new Map<HeroSlug, number>();
  for (const points of picked) {
    for (const [slug, value] of Object.entries(points) as [HeroSlug, number][]) {
      totals.set(slug, (totals.get(slug) ?? 0) + value);
    }
  }
  return totals;
}

/** The hero an answer speaks for most: the one it gives two points. */
export function getMainHero(answer: QuizAnswer): HeroSlug {
  const entries = Object.entries(answer.points) as [HeroSlug, number][];
  return entries.reduce((best, entry) => (entry[1] > best[1] ? entry : best))[0];
}

/** Heroes with points, highest first. The result leads even when another hero ties with it. */
export function getQuizScores(questions: QuizQuestion[], answers: number[], result: HeroSlug): QuizScore[] {
  return [...addUp(pickedPoints(questions, answers))]
    .map(([slug, points]) => ({ slug, points }))
    .sort((a, b) => b.points - a.points || Number(b.slug === result) - Number(a.slug === result));
}

/**
 * Hero with the most points. `answers[i]` is the index picked for question i.
 * On a tie, the hero who scored more on the last question wins, then the one before it, and so on.
 */
export function getQuizResult(questions: QuizQuestion[], answers: number[]): HeroSlug {
  const picked = pickedPoints(questions, answers);
  const totals = addUp(picked);

  const top = Math.max(...totals.values());
  let leaders = [...totals.keys()].filter((slug) => totals.get(slug) === top);

  for (let i = picked.length - 1; i >= 0 && leaders.length > 1; i--) {
    const scoreHere = (slug: HeroSlug) => picked[i][slug] ?? 0;
    const best = Math.max(...leaders.map(scoreHere));
    leaders = leaders.filter((slug) => scoreHere(slug) === best);
  }
  return leaders[0];
}
