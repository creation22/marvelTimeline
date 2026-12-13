"use client";

import { useSearchParams } from "next/navigation";
import type { QuizCharacter } from "@/data/quiz-characters";
import { FriendNote } from "./FriendNote";

/** Results used to be shared as /quiz?r=thor. Those links still work. Unknown values show nothing. */
export function OldLinkNote({ characters }: { characters: QuizCharacter[] }) {
  const slug = useSearchParams().get("r");
  const character = characters.find((c) => c.slug === slug);
  return character ? <FriendNote character={character} /> : null;
}
