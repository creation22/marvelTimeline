import type { QuizCharacter } from "@/data/quiz-characters";

/** Shown when the quiz is opened from a shared result */
export function FriendNote({ character }: { character: QuizCharacter }) {
  return (
    <p
      className="mb-6 w-fit border-2 border-[var(--pt-ink)] px-3 py-2.5 text-[13px] leading-relaxed sm:px-4 sm:text-sm"
      style={{ background: character.color }}
    >
      Your friend got <strong>{character.name}</strong>. Who will you get?
    </p>
  );
}
