import { QUIZ_PROFILES, type QuizCharacter } from "@/data/quiz-characters";
import { getCharacter } from "@/lib/data";

/** Everyone the quiz can give, with names from the catalog. Server only: the catalog is large. */
export const QUIZ_CHARACTERS: QuizCharacter[] = QUIZ_PROFILES.map((profile) => {
  const entry = getCharacter(profile.slug);
  if (!entry) throw new Error(`Quiz character ${profile.slug} is not in the catalog`);
  return { ...profile, name: profile.name ?? entry.name, realName: "realName" in entry ? entry.realName : undefined };
});
