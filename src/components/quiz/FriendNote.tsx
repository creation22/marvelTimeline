"use client";

import { useSearchParams } from "next/navigation";
import type { QuizCharacter } from "@/data/quiz-characters";

/** Shown when the quiz is opened from a shared link such as /quiz?r=thor. Unknown values show nothing. */
export function FriendNote({ characters }: { characters: QuizCharacter[] }) {
  const slug = useSearchParams().get("r");
  const character = characters.find((c) => c.slug === slug);
  if (!character) return null;

  return (
    <p
      className="mb-6 w-fit border-2 border-[var(--pt-ink)] px-3 py-2.5 text-[13px] leading-relaxed sm:px-4 sm:text-sm"
      style={{ background: character.color }}
    >
      Your friend got <strong>{character.name}</strong>. Who will you get?
    </p>
  );
}
