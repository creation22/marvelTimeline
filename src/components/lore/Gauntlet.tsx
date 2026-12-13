import Image from "next/image";
import { INFINITY_STONES } from "@/data/infinity-stones";

/** Scene units. The photo is 804 wide and starts 200 from the left. */
const SCENE = { width: 1200, height: 1010 };

/** Where each stone sits on the glove, and where its label goes. */
const SPOTS: Record<string, { stone: [number, number]; label: [number, number] }> = {
  "soul-stone": { stone: [394, 465], label: [195, 480] },
  "reality-stone": { stone: [461, 450], label: [195, 300] },
  "mind-stone": { stone: [496, 610], label: [195, 670] },
  "space-stone": { stone: [574, 469], label: [1000, 190] },
  "power-stone": { stone: [666, 501], label: [1000, 350] },
  "time-stone": { stone: [799, 707], label: [1000, 740] },
};

/** The gauntlet with a labelled link for every stone. */
export function Gauntlet() {
  return (
    <figure>
      <div
        className="relative border-2 border-[var(--pt-ink)] bg-[#1a1a1a] shadow-[4px_4px_0_var(--pt-ink)]"
        style={{ aspectRatio: `${SCENE.width} / ${SCENE.height}` }}
      >
        <Image
          src="/images/lore/infinity-gauntlet.webp"
          alt="Bronze Infinity Gauntlet with all six stones set in it"
          width={1100}
          height={1382}
          priority
          sizes="(min-width: 1024px) 400px, 67vw"
          className="absolute inset-y-0 left-[16.67%] h-full w-[67%]"
        />
        <svg viewBox={`0 0 ${SCENE.width} ${SCENE.height}`} className="absolute inset-0 h-full w-full" aria-hidden>
          {INFINITY_STONES.map((s) => {
            const { stone, label } = SPOTS[s.slug];
            return (
              <line key={s.slug} x1={stone[0]} y1={stone[1]} x2={label[0]} y2={label[1]} stroke="#fff" strokeWidth={4} />
            );
          })}
        </svg>
        <ul>
          {INFINITY_STONES.map((s) => {
            const [x, y] = SPOTS[s.slug].label;
            const left = x < SCENE.width / 2;
            return (
              <li
                key={s.slug}
                className="absolute -translate-y-1/2"
                style={{
                  top: `${(y / SCENE.height) * 100}%`,
                  ...(left ? { right: `${100 - (x / SCENE.width) * 100}%` } : { left: `${(x / SCENE.width) * 100}%` }),
                }}
              >
                <a
                  href={`#${s.slug}`}
                  aria-label={s.name}
                  className="flex min-h-9 items-center px-1 text-[12px] sm:px-1.5 font-bold text-white underline decoration-2 underline-offset-4 sm:text-[14px]"
                  style={{ textDecorationColor: s.color }}
                >
                  {s.name.replace(" Stone", "")}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <figcaption className="mt-3 text-[12px] leading-relaxed text-[var(--pt-muted)]">
        A replica,{" "}
        <a
          href="https://commons.wikimedia.org/wiki/File:Infinity_Gauntlet_-_2018_Atlanta_Comic_Con.jpg"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2"
        >
          photographed at Atlanta Comic Con
        </a>
        . Stone colors changed to match the films.
      </figcaption>
    </figure>
  );
}
