import { QUIZ_QUESTIONS, TRAITS, type QuizAnswer, type Trait } from "@/data/quiz";

export interface TraitLevel {
  trait: Trait;
  /** 1 to 10, where 5 is an average set of answers */
  level: number;
}

const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);
const mean = (list: number[]) => sum(list) / list.length;
const variance = (list: number[]) => mean(list.map((x) => (x - mean(list)) ** 2));

/**
 * What picking at random would score for each trait, and how far that usually varies.
 * Without this, a trait that shows up in more answers would win more often.
 */
const USUAL = TRAITS.map((trait) => {
  const perQuestion = QUIZ_QUESTIONS.map((q) => q.answers.map((a) => a.points[trait] ?? 0));
  return { mean: sum(perQuestion.map(mean)), spread: Math.sqrt(sum(perQuestion.map(variance))) };
});

/** How far above or below average the answers are on each trait. `answers[i]` is the index picked for question i. */
function getScores(answers: number[]): number[] {
  return TRAITS.map((trait, t) => {
    const points = sum(answers.map((answer, i) => QUIZ_QUESTIONS[i].answers[answer].points[trait] ?? 0));
    return (points - USUAL[t].mean) / USUAL[t].spread;
  });
}

/** 1 when two personalities have the same shape, 0 when they have nothing in common */
function similarity(a: number[], b: number[]): number {
  return sum(a.map((x, i) => x * b[i])) / (Math.hypot(...a) * Math.hypot(...b) || 1);
}

/** Every character, closest to the answers first. `match` is a whole number from 0 to 100. */
export function rankCharacters<T extends { traits: number[] }>(characters: T[], answers: number[]) {
  const usual = TRAITS.map((_, t) => {
    const all = characters.map((c) => c.traits[t]);
    return { mean: mean(all), spread: Math.sqrt(variance(all)) };
  });
  const scores = getScores(answers);
  return characters
    .map((character) => {
      const shape = character.traits.map((x, t) => (x - usual[t].mean) / usual[t].spread);
      return { character, closeness: similarity(scores, shape) };
    })
    .sort((a, b) => b.closeness - a.closeness)
    .map(({ character, closeness }) => ({ character, match: Math.max(0, Math.round(closeness * 100)) }));
}

/** The person's own traits, strongest first. */
export function getTraitLevels(answers: number[]): TraitLevel[] {
  return getScores(answers)
    .map((score, t) => ({ trait: TRAITS[t], score }))
    .sort((a, b) => b.score - a.score)
    .map(({ trait, score }) => ({ trait, level: Math.min(10, Math.max(1, Math.round(5 + score * 2))) }));
}

/** The trait an answer speaks for most. */
export function getMainTrait(answer: QuizAnswer): Trait {
  return Object.keys(answer.points)[0] as Trait;
}
