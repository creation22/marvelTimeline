import { useState, type RefObject } from "react";
import Image from "next/image";
import Link from "next/link";
import type { QuizCharacter } from "@/data/quiz-characters";
import { characterThumb } from "@/lib/images";
import { DownloadCard } from "./DownloadCard";
import type { CardResult } from "./QuizCard";
import { canShareFiles, isTouch } from "./share-support";
import { ShareResult } from "./ShareResult";
import { useCardPicture, type PictureType } from "./useCardPicture";

export function QuizResult({
  result,
  others,
  headingRef,
  owner,
  onOwnerChange,
  onRestart,
}: {
  result: CardResult;
  /** The next closest characters */
  others: { character: QuizCharacter; match: number }[];
  headingRef: RefObject<HTMLHeadingElement | null>;
  owner: string;
  onOwnerChange: (name: string) => void;
  onRestart: () => void;
}) {
  const { character } = result;
  const { slug, name, realName, why } = character;
  // Phones share the file, computers paste from the clipboard
  const [ahead] = useState<PictureType>(() => (isTouch() && canShareFiles() ? "image/jpeg" : "image/png"));
  const { getPicture, icons } = useCardPicture(result, owner.trim(), ahead);
  const textLink = "inline-flex min-h-11 items-center underline underline-offset-4";

  return (
    <div className="min-w-0 max-w-xl">
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="font-display text-[2.5rem] font-bold leading-[0.98] tracking-[-0.04em] text-balance outline-none sm:text-6xl"
      >
        You are {name}
      </h2>
      {realName && realName !== name && <p className="mt-2 text-sm text-[var(--pt-muted)]">{realName}</p>}
      <p className="mt-4 text-sm leading-relaxed sm:text-base">{why}</p>

      <h3 className="mt-6 font-display text-base font-bold">You are also close to</h3>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
        {others.map((other) => (
          <li key={other.character.slug}>
            <Link
              href={`/characters/${other.character.slug}`}
              className="flex min-h-12 items-center gap-2 text-[13px] leading-tight hover:underline"
            >
              <Image
                src={characterThumb(other.character.slug)}
                alt=""
                width={36}
                height={36}
                unoptimized
                className="h-9 w-9 border-2 border-[var(--pt-ink)] object-cover object-top"
              />
              <span>
                <strong>{other.character.name}</strong> {other.match}%
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <label className="mt-5 block font-display text-base font-bold" htmlFor="card-owner">
        Put your name on the card
      </label>
      <input
        id="card-owner"
        value={owner}
        onChange={(e) => onOwnerChange(e.target.value)}
        maxLength={20}
        autoComplete="nickname"
        className="mt-2 min-h-12 w-full max-w-sm border-2 border-[var(--pt-ink)] bg-white px-3.5 text-base"
      />

      <DownloadCard slug={slug} getPicture={getPicture} />
      <ShareResult character={character} getPicture={getPicture} />
      {icons}

      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[13px] font-bold">
        <Link href={`/characters/${slug}`} className={textLink}>
          More about {name}
        </Link>
        <button type="button" onClick={onRestart} className={textLink}>
          Take it again
        </button>
      </div>
    </div>
  );
}
