import type { HeroSlug, QuizQuestion } from "@/data/quiz";

/**
 * Hero with the most points. `answers[i]` is the index picked for question i.
 * On a tie, the hero who scored more on the last question wins, then the one before it, and so on.
 */
export function getQuizResult(questions: QuizQuestion[], answers: number[]): HeroSlug {
  const picked = questions.map((q, i) => q.answers[answers[i]].points);

  const totals = new Map<HeroSlug, number>();
  for (const points of picked) {
    for (const [slug, value] of Object.entries(points) as [HeroSlug, number][]) {
      totals.set(slug, (totals.get(slug) ?? 0) + value);
    }
  }

  const top = Math.max(...totals.values());
  let leaders = [...totals.keys()].filter((slug) => totals.get(slug) === top);

  for (let i = picked.length - 1; i >= 0 && leaders.length > 1; i--) {
    const scoreHere = (slug: HeroSlug) => picked[i][slug] ?? 0;
    const best = Math.max(...leaders.map(scoreHere));
    leaders = leaders.filter((slug) => scoreHere(slug) === best);
  }
  return leaders[0];
}
