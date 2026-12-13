import type { CSSProperties } from "react";
import Image from "next/image";
import { EVIDENCE_LABEL, POWERS, type Evidence } from "@/data/doom/powers";

const IMAGE = { width: 1119, height: 1300 };
/** Wide layout, in scene units: the figure in the middle with room for labels on both sides. */
const SCENE = { width: 1200, height: 1130, figureLeft: 135, figureHeight: 1080 };
const SCALE = SCENE.figureHeight / IMAGE.height;
const LABEL_WIDTH = 290;

interface Spot {
  /** The body part, in image pixels. */
  point: [number, number];
  side: "left" | "right";
  /** Small screens: where the number sits, in image pixels from the left, level with the point. */
  numberX: number;
  /** Height of the label's rule in scene units. Leave out to run straight across to the point. */
  ruleY?: number;
}

const SPOTS: Record<string, Spot> = {
  mind: { point: [535, 115], side: "left", numberX: 370 },
  sorcery: { point: [703, 62], side: "right", numberX: 930, ruleY: 92 },
  machines: { point: [765, 262], side: "right", numberX: 960 },
  armor: { point: [500, 345], side: "left", numberX: 280 },
  blasts: { point: [345, 612], side: "left", numberX: 130 },
  latveria: { point: [864, 655], side: "right", numberX: 1030 },
  flight: { point: [330, 1212], side: "left", numberX: 130, ruleY: 1062 },
};

const percent = (part: number, whole: number) => `${((part / whole) * 100).toFixed(2)}%`;

function place({ point, side, ruleY }: Spot) {
  const x = SCENE.figureLeft + point[0] * SCALE;
  const y = point[1] * SCALE;
  const rule = ruleY ?? y;
  const outer = side === "left" ? 0 : SCENE.width;
  const elbow = side === "left" ? LABEL_WIDTH + 20 : SCENE.width - LABEL_WIDTH - 20;
  return { x, y, rule, line: `${outer},${rule} ${elbow},${rule} ${x},${y}` };
}

/**
 * Doom with every power marked on his body. Small screens get a numbered square beside each
 * point, wide screens get ruled callouts. Both link to the full entry in the list below.
 */
export function PowerFigure() {
  return (
    <div
      className="relative mx-auto aspect-[1119/1300] max-w-xl lg:aspect-[1200/1130] lg:max-w-none"
      style={
        {
          "--figure-left": percent(SCENE.figureLeft, SCENE.width),
          "--figure-width": percent(IMAGE.width * SCALE, SCENE.width),
        } as CSSProperties
      }
    >
      <Image
        src="/images/doom/doom-figure.webp"
        alt="Doctor Doom standing in steel armor and a green hooded cloak, one hand raised, the other open at his side"
        width={IMAGE.width}
        height={IMAGE.height}
        sizes="(min-width: 1152px) 860px, (min-width: 1024px) 75vw, (min-width: 600px) 576px, 100vw"
        className="absolute left-0 top-0 h-auto w-full lg:left-[var(--figure-left)] lg:w-[var(--figure-width)]"
      />

      <svg viewBox={`0 0 ${IMAGE.width} ${IMAGE.height}`} className="absolute inset-0 h-full w-full lg:hidden" aria-hidden>
        {POWERS.map(({ id, evidence }) => {
          const { point, numberX } = SPOTS[id];
          return <Leader key={id} line={`${numberX},${point[1]} ${point}`} end={point} size={26} evidence={evidence} />;
        })}
      </svg>
      <svg
        viewBox={`0 0 ${SCENE.width} ${SCENE.height}`}
        className="absolute inset-0 hidden h-full w-full lg:block"
        aria-hidden
      >
        {POWERS.map(({ id, evidence }) => {
          const { x, y, line } = place(SPOTS[id]);
          return <Leader key={id} line={line} end={[x, y]} size={12} evidence={evidence} />;
        })}
      </svg>

      <ol>
        {POWERS.map((power, i) => {
          const spot = SPOTS[power.id];
          const { rule } = place(spot);
          return (
            <li key={power.id}>
              <a
                href={`#power-${power.id}`}
                aria-label={`${i + 1}. ${power.name}`}
                className="absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center border-2 border-[var(--doom-line)] bg-[var(--doom-panel)] text-sm font-bold lg:hidden"
                style={{ left: percent(spot.numberX, IMAGE.width), top: percent(spot.point[1], IMAGE.height) }}
              >
                {i + 1}
              </a>
              <a
                href={`#power-${power.id}`}
                className={`group absolute hidden lg:block ${spot.side === "left" ? "left-0" : "right-0"}`}
                style={{ top: percent(rule, SCENE.height), width: percent(LABEL_WIDTH, SCENE.width) }}
              >
                <span className="absolute inset-x-0 bottom-full block pb-2">
                  <span
                    className={`block text-xs ${power.evidence === "comics" ? "text-[var(--doom-muted)]" : "text-[var(--doom-green)]"}`}
                  >
                    {EVIDENCE_LABEL[power.evidence]}
                  </span>
                  <span className="mt-0.5 block font-display text-lg font-bold leading-tight group-hover:text-[var(--doom-green)] xl:text-xl">
                    {i + 1}. {power.name}
                  </span>
                </span>
                <span className="block pt-2 text-xs leading-snug text-[var(--doom-ink)]">{power.short}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

interface LeaderProps {
  line: string;
  end: [number, number];
  size: number;
  evidence: Evidence;
}

/** A line with a square on the body part. The dark edge keeps it readable over the armor. */
function Leader({ line, end: [x, y], size, evidence }: LeaderProps) {
  const color = evidence === "comics" ? "var(--doom-muted)" : "var(--doom-green)";
  return (
    <g fill="none" strokeWidth={6}>
      <polyline points={line} stroke="var(--doom-bg)" vectorEffect="non-scaling-stroke" />
      <polyline points={line} stroke={color} strokeWidth={2} vectorEffect="non-scaling-stroke" />
      <rect
        x={x - size / 2}
        y={y - size / 2}
        width={size}
        height={size}
        fill={color}
        stroke="var(--doom-bg)"
        strokeWidth={2}
        vectorEffect="non-scaling-stroke"
      />
    </g>
  );
}
