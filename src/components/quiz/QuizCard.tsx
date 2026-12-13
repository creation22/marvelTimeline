"use client";

import Image from "next/image";
import { useState, type CSSProperties, type PointerEvent } from "react";
import { QUIZ_HEROES, QUIZ_QUESTIONS, type HeroSlug, type QuizHero } from "@/data/quiz";
import { characterHero } from "@/lib/images";
import type { QuizScore } from "@/lib/quiz";
import { cn } from "@/lib/utils";
import styles from "./quiz-card.module.css";

/** Most points one hero can get: four answers worth 2 and four worth 1 */
const MAX_POINTS = 12;

const heroBySlug = new Map(QUIZ_HEROES.map((h) => [h.slug, h]));
export const heroColor = (slug: HeroSlug) => heroBySlug.get(slug)?.color;

/** Two words, or the halves of Spider-Man, go on two lines. The longest one sets the size. */
function lettering(title: string) {
  const words = title.replace("-", "- ").split(" ");
  const longest = Math.max(...words.map((w) => w.length));
  return { words, size: `${Math.min(words.length > 1 ? 20 : 27, 142 / longest)}cqw` };
}

function Front({ hero, scores, owner, onReady }: { hero: QuizHero; scores: QuizScore[]; owner: string; onReady: () => void }) {
  const { words, size } = lettering(hero.heroName ?? hero.name);
  return (
    <div className={cn(styles.face, styles.front)} style={{ "--hero": hero.color, "--name": size } as CSSProperties}>
      <div className={styles.picture}>
        <Image
          src={characterHero(hero.slug)}
          alt=""
          fill
          loading="eager"
          sizes="360px"
          className="object-cover"
          style={{ objectPosition: hero.focus }}
          onLoad={onReady}
          onError={onReady}
        />
        {owner && <p className={cn("font-display", styles.owner)}>{owner}</p>}
      </div>
      <p className={cn("font-display", styles.name)} data-lines={words.length}>
        {words.map((word) => (
          <span key={word} className="block">
            {word}
          </span>
        ))}
      </p>
      <div className={styles.details}>
        <p className={cn("font-display", styles.line)}>{hero.line}</p>
        <ul className={styles.scores}>
          {scores.slice(0, 3).map(({ slug, points }) => (
            <li key={slug} className={styles.score}>
              <span className="truncate">{heroBySlug.get(slug)?.heroName ?? heroBySlug.get(slug)?.name}</span>
              <span className={styles.track}>
                <span className={cn("block", styles.bar)} style={{ width: `${(points / MAX_POINTS) * 100}%` }} />
              </span>
              <span className={styles.points}>{points}</span>
            </li>
          ))}
        </ul>
        <p className={styles.address}>marveltimeline.space/quiz</p>
      </div>
      <span className={styles.shine} />
    </div>
  );
}

/** Lies face down while the quiz runs and collects a colour per answer. Turns over once there is a result. */
export function QuizCard({
  picked,
  hero,
  scores,
  owner,
}: {
  picked: HeroSlug[];
  hero?: QuizHero;
  scores: QuizScore[];
  owner: string;
}) {
  const [readyFor, setReadyFor] = useState<HeroSlug | null>(null);

  function tilt(e: PointerEvent<HTMLDivElement>) {
    if (!hero) return;
    const el = e.currentTarget;
    const box = el.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 14}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 18}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.dataset.held = "";
  }

  function settle(e: PointerEvent<HTMLDivElement>) {
    const el = e.currentTarget;
    el.style.removeProperty("--rx");
    el.style.removeProperty("--ry");
    delete el.dataset.held;
  }

  return (
    <div
      className={styles.stage}
      role="img"
      aria-label={
        hero
          ? `Your card: ${hero.heroName ?? hero.name}. ${hero.line}`
          : `Your card, face down. ${picked.length} of ${QUIZ_QUESTIONS.length} colours collected.`
      }
    >
      <div className={styles.tilt} onPointerMove={tilt} onPointerLeave={settle} onPointerCancel={settle}>
        <div className={styles.flip} data-open={hero && readyFor === hero.slug ? "" : undefined}>
          {hero && (
            <Front key={hero.slug} hero={hero} scores={scores} owner={owner} onReady={() => setReadyFor(hero.slug)} />
          )}
          <div className={cn(styles.face, styles.back)}>
            <p className={cn("font-display", styles.mark)}>?</p>
            <div className={styles.slots}>
              {QUIZ_QUESTIONS.map((q, i) => (
                <span
                  key={q.question}
                  className={styles.slot}
                  data-filled={picked[i] ? "" : undefined}
                  style={picked[i] && { background: heroColor(picked[i]) }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
