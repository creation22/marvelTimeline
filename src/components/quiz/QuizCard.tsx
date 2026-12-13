"use client";

import Image from "next/image";
import { useState, type CSSProperties, type PointerEvent } from "react";
import { QUIZ_QUESTIONS, type Trait } from "@/data/quiz";
import type { QuizCharacter } from "@/data/quiz-characters";
import { characterHero } from "@/lib/images";
import type { TraitLevel } from "@/lib/quiz";
import { cn } from "@/lib/utils";
import styles from "./quiz-card.module.css";
import { TRAIT_LOOKS } from "./traits";

const LEVELS = Array.from({ length: 10 }, (_, i) => i + 1);

export interface CardResult {
  character: QuizCharacter;
  /** 0 to 100 */
  match: number;
  levels: TraitLevel[];
  /** Place in the full set, starting at 1 */
  number: number;
  total: number;
}

/** Two words, or the halves of Spider-Man, go on two lines. The longest one sets the size. */
function lettering(title: string) {
  const words = title.replace("-", "- ").split(" ");
  const longest = Math.max(...words.map((w) => w.length));
  return { words, size: `${Math.min(words.length > 1 ? 18.5 : 25, 130 / longest)}cqw` };
}

function Front({ result, owner, onReady }: { result: CardResult; owner: string; onReady: () => void }) {
  const { character, match, levels, number, total } = result;
  const { words, size } = lettering(character.name);
  return (
    <div
      className={cn(styles.face, styles.front)}
      style={{ "--hero": character.color, "--name": size } as CSSProperties}
    >
      <div className={styles.inner}>
        <div className={styles.art}>
          <Image
            src={characterHero(character.slug)}
            alt=""
            fill
            loading="eager"
            sizes="384px"
            className="object-cover"
            style={{ objectPosition: character.focus ?? "50% 6%" }}
            onLoad={onReady}
            onError={onReady}
          />
          <span className={styles.foil} />
        </div>

        {owner && <p className={cn("font-display", styles.owner)}>{owner}</p>}
        <p className={cn("font-display", styles.match)}>
          {match}%<span>match</span>
        </p>

        <div className={styles.body}>
          <p className={cn("font-display", styles.name)}>
            {words.map((word) => (
              <span key={word} className="block">
                {word}
              </span>
            ))}
          </p>
          <p className={cn("font-display", styles.line)}>{character.line}</p>
          <ul className={styles.stats}>
            {levels.slice(0, 4).map(({ trait, level }) => {
              const { label, color, Icon } = TRAIT_LOOKS[trait];
              return (
                <li key={trait} style={{ "--trait": color } as CSSProperties}>
                  <p className={styles.stat}>
                    <Icon strokeWidth={2.5} />
                    <span>{label}</span>
                    <strong>{level}</strong>
                  </p>
                  <span className={styles.pips}>
                    {LEVELS.map((n) => (
                      <span key={n} data-on={n <= level ? "" : undefined} />
                    ))}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className={styles.small}>
            <span>marveltimeline.space/quiz</span>
            <span>
              {number} of {total}
            </span>
          </p>
        </div>
        <span className={styles.sweep} />
      </div>
    </div>
  );
}

/** Lies face down while the quiz runs and gets a stamp per answer. Turns over once there is a result. */
export function QuizCard({ stamps, result, owner }: { stamps: Trait[]; result?: CardResult; owner: string }) {
  const [readyFor, setReadyFor] = useState<string | null>(null);
  const slug = result?.character.slug;

  function tilt(e: PointerEvent<HTMLDivElement>) {
    if (!result) return;
    const el = e.currentTarget;
    const box = el.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 16}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 20}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.dataset.held = "";
  }

  function settle(e: PointerEvent<HTMLDivElement>) {
    const el = e.currentTarget;
    for (const name of ["--rx", "--ry", "--mx", "--my"]) el.style.removeProperty(name);
    delete el.dataset.held;
  }

  return (
    <div
      className={styles.stage}
      role="img"
      aria-label={
        result
          ? `Your card: ${result.character.name}, ${result.match}% match. ${result.character.line} ` +
            result.levels
              .slice(0, 4)
              .map(({ trait, level }) => `${TRAIT_LOOKS[trait].label} ${level}`)
              .join(", ")
          : `Your card, face down. ${stamps.length} of ${QUIZ_QUESTIONS.length} stamps.`
      }
    >
      <div className={styles.tilt} onPointerMove={tilt} onPointerLeave={settle} onPointerCancel={settle}>
        <div className={styles.flip} data-open={slug && readyFor === slug ? "" : undefined}>
          {result && <Front key={slug} result={result} owner={owner} onReady={() => setReadyFor(result.character.slug)} />}
          <div className={cn(styles.face, styles.back)}>
            <p className={cn("font-display", styles.mark)}>?</p>
            <div className={styles.slots}>
              {QUIZ_QUESTIONS.map((q, i) => {
                const look = stamps[i] && TRAIT_LOOKS[stamps[i]];
                return (
                  <span key={q.question} className={styles.slot}>
                    {look && (
                      <span key={stamps[i]} className={styles.stamp} style={{ background: look.color }}>
                        <look.Icon strokeWidth={2.5} />
                      </span>
                    )}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
