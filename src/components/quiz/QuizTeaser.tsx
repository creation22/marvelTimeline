import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { characterHero } from "@/lib/images";
import { cn } from "@/lib/utils";
import styles from "./quiz-teaser.module.css";

const HEROES = [
  { slug: "thor", metal: "#45dbe3", side: styles.left },
  { slug: "tony-stark", metal: "#ffc21a", side: styles.right },
];

/** Home page link to the quiz: two finished cards with a face-down one between them */
export function QuizTeaser() {
  return (
    <Link href="/quiz" className={styles.box}>
      <span aria-hidden className={styles.fan}>
        {HEROES.map(({ slug, metal, side }) => (
          <span key={slug} className={cn(styles.card, side)} style={{ "--metal": metal } as CSSProperties}>
            <span className={styles.face}>
              <Image
                src={characterHero(slug)}
                alt=""
                fill
                sizes="96px"
                loading="eager"
                className="object-cover object-top"
              />
            </span>
          </span>
        ))}
        <span className={cn(styles.card, styles.middle)} style={{ "--metal": "#ffd86b" } as CSSProperties}>
          <span className={styles.mystery}>
            <span className="font-display">?</span>
          </span>
        </span>
      </span>
      <span className="min-w-0">
        <span className={cn("font-display", styles.title)}>Check which Avenger character you are</span>
        <span className={styles.action}>Take the quiz</span>
      </span>
    </Link>
  );
}
