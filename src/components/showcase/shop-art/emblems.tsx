import type { ReactNode } from "react";

/**
 * Our own hero emblems, drawn in a box from -12 to 12 so they can sit on any
 * product. `f` is the emblem colour and `k` the colour behind it.
 */
type Draw = (f: string, k: string) => ReactNode;

const INK = "#1a1a1a";

function star(points: number, outer: number, inner: number): string {
  const step = Math.PI / points;
  return Array.from({ length: points * 2 }, (_, i) => {
    const r = i % 2 ? inner : outer;
    const a = i * step - Math.PI / 2;
    return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

const letter = (text: string): Draw =>
  function Letter(f) {
    return (
      <text
        y="7.4"
        textAnchor="middle"
        fontSize="21"
        fontWeight="900"
        fontFamily="Arial Black, Arial, sans-serif"
        fill={f}
      >
        {text}
      </text>
    );
  };

const fist = (f: string, k: string) => (
  <>
    <path d="M-8-5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7z" fill={f} />
    <path d="M-4-7v6M0-7v6M4-7v6M-8 0h11a2.4 2.4 0 0 1 0 4.500h-4" fill="none" stroke={k} strokeWidth="1.500" />
    <rect x="-5" y="8" width="10" height="4" fill={f} />
  </>
);

export const EMBLEMS = {
  spider: (f) => (
    <>
      <ellipse cy="3.500" rx="3.700" ry="5.500" fill={f} />
      <circle cy="-3.500" r="2.600" fill={f} />
      <path
        d="M-2-2-6.500-5.500-7-11M2-2 6.500-5.500 7-11M-3 0-9-1.500-11-6M3 0 9-1.500 11-6M-3 4-9 4.500-11 9M3 4 9 4.500 11 9M-2 7-5.500 8.500-6 12M2 7 5.500 8.500 6 12"
        fill="none"
        stroke={f}
        strokeWidth="1.700"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </>
  ),
  reactor: (f, k) => (
    <>
      <circle r="11" fill={f} />
      <circle r="8.500" fill={k} />
      <circle r="6.800" fill="#bdf3ff" />
      <path d="M-4.500-3h9L0 5z" fill="#fff" stroke={k} strokeWidth="1.400" />
      <path d="M0-11v3M0 8v3M-11 0h3M8 0h3" stroke={k} strokeWidth="2" />
    </>
  ),
  shield: () => (
    <>
      <circle r="11.500" fill="#d7263d" stroke={INK} />
      <circle r="8.700" fill="#fff" />
      <circle r="6.200" fill="#2349b5" />
      <polygon points={star(5, 5.400, 2.200)} fill="#fff" />
    </>
  ),
  hammer: (f, k) => (
    <g transform="rotate(-28)">
      <rect x="-1.700" y="0" width="3.400" height="12" rx="1" fill="#8a5a34" />
      <path d="M-10-7 -8-9.500H8L10-7V-1L8 1.500H-8L-10-1z" fill={f} />
      <path d="M-6-9v10M6-9v10" stroke={k} strokeWidth="1.300" />
    </g>
  ),
  axe: (f) => (
    <g transform="rotate(24)">
      <rect x="-1.300" y="-11" width="2.600" height="23" rx="1" fill="#8a5a34" />
      <path d="M1-10C6-12 10-9 11-3 7-5 4-4 1-2zM-1-9h-7v6h7z" fill={f} />
    </g>
  ),
  fist,
  gauntlet: (f, k) => (
    <>
      {fist(f, k)}
      <circle cx="-6" cy="-5" r="1.500" fill="#7c3aed" />
      <circle cx="-2" cy="-5" r="1.500" fill="#2b6cff" />
      <circle cx="2" cy="-5" r="1.500" fill="#e11d2e" />
      <circle cx="6" cy="-5" r="1.500" fill="#ff8a00" />
      <circle cx="4.500" cy="5" r="1.700" fill="#19c37d" />
    </>
  ),
  hourglass: (f) => <path d="M-7-10H7L1.500 0 7 10H-7L-1.500 0z" fill={f} />,
  arrow: (f, k) => (
    <>
      <circle r="10" fill={f} />
      <circle r="7" fill={k} />
      <circle r="4" fill={f} />
      <path d="M1-1 11-11M8-11.500l3.500-.5-.5 3.500" stroke={INK} strokeWidth="1.800" fill="none" />
    </>
  ),
  doom: (f) => (
    <>
      <path d="M0-12C8-12 11-6 11 2L9 12H-9L-11 2C-11-6-8-12 0-12z" fill={f} />
      <path d="M0-8C5-8 7-4 7 1L5 9H-5L-7 1C-7-4-5-8 0-8z" fill="#b9c0c4" />
      <path d="M-5.500-2.500-1.500-1v2h-4zM5.500-2.500 1.500-1v2h4z" fill={INK} />
      <path d="M-3 5h6M-2-5h0M-2 7h4" stroke={INK} strokeWidth="1.200" />
    </>
  ),
  eye: (f, k) => (
    <>
      <path d="M-11.500 0Q0-12 11.500 0 0 12-11.500 0z" fill={f} />
      <circle r="4.800" fill={k} />
      <circle r="2.600" fill="#19c37d" />
    </>
  ),
  crown: (f) => (
    <path d="M-11-8-5-4 0-11 5-4 11-8 8.500 3C6 0 3 1 0 6-3 1-6 0-8.500 3z" fill={f} stroke={f} strokeLinejoin="round" />
  ),
  gem: (f, k) => (
    <>
      <path d="M0-11 8-3 0 11-8-3z" fill={f} />
      <path d="M-8-3H8M-3-3 0 11 3-3 0-11z" fill="none" stroke={k} strokeWidth="1.200" />
    </>
  ),
  panther: (f, k) => (
    <>
      <path d="M-9-11-4-7Q0-8 4-7L9-11 9.500-1Q9 7 0 11.500-9 7-9.500-1z" fill={f} />
      <path d="M-7-2-2 1-5.500 2.500zM7-2 2 1 5.500 2.500z" fill={k} />
      <path d="M-1.500 5h3L0 6.500z" fill={k} />
    </>
  ),
  redstar: () => <polygon points={star(5, 11, 4.500)} fill="#d7263d" stroke="#fff" strokeWidth="1.200" />,
  wings: (f) => (
    <>
      <path d="M-1.500 3C-6 5-11 1-12-8c3 3 5 3 10.500 4zM1.500 3C6 5 11 1 12-8 9-5 7-5 1.500-4z" fill={f} />
      <path d="M0-6 2.500 0 0 9-2.500 0z" fill={f} />
    </>
  ),
  horns: (f, k) => (
    <>
      <path d="M-5 0C-13-2-12-10-8-12-9-7-7-5-3-5zM5 0C13-2 12-10 8-12 9-7 7-5 3-5z" fill={f} />
      <path d="M-6-4Q0-8 6-4V4L2.500 11V3L0 0-2.500 3v8L-6 4z" fill={f} />
      <path d="M0-6v5" stroke={k} strokeWidth="1.200" />
    </>
  ),
  claws: (f) => (
    <path d="M-9-11C-5-5-5 4-8 11-8 4-10-3-9-11zM-1-12C3-5 3 5-1 12 0 4-2-4-1-12zM8-11C12-5 11 4 7 11 8 4 7-3 8-11z" fill={f} />
  ),
  deadpool: (f) => (
    <>
      <circle r="11" fill={f} stroke={INK} strokeWidth="1.200" />
      <path d="M-9-1.500Q-7-8-2-4.500L-2 4Q-7 6-9-1.500zM9-1.500Q7-8 2-4.500L2 4Q7 6 9-1.500z" fill={INK} />
      <path d="M-7-1.500-3 0-6 1.500zM7-1.500 3 0 6 1.500z" fill="#fff" />
    </>
  ),
  venom: () => (
    <>
      <path d="M0-12C8-12 11-6 10 1 9 8 5 12 0 12S-9 8-10 1C-11-6-8-12 0-12z" fill={INK} stroke="#fff" strokeWidth=".8" />
      <path d="M-8.500-6Q-3-5-2 0-7 1-8.500-6zM8.500-6Q3-5 2 0 7 1 8.500-6z" fill="#fff" />
      <path d="M-7 3.500h14L6 6 5 9 3.500 6.500 2 10 0 7-2 10-3.500 6.500-5 9-6 6z" fill="#fff" />
      <path d="M0 6q3 2 1 6" stroke="#e11d2e" strokeWidth="2" fill="none" />
    </>
  ),
  flame: (f, k) => (
    <>
      <path d="M1-12C2-6 9-4 8 4 7.500 9 4 12 0 12S-8 9-8 4C-8 0-5-1-5-5-2-4-1-2-1 0 2-3 2-8 1-12z" fill={f} />
      <path d="M0 2C3 4 4 6 3 8.500 2 11-2 11-3 8.500-3.500 6-1 5 0 2z" fill={k} />
    </>
  ),
  four: letter("4"),
  ex: letter("X"),
  team: letter("A"),
  surf: (f) => (
    <g transform="rotate(38)">
      <path d="M0-12.500C5-8 5 8 0 12.500-5 8-5-8 0-12.500z" fill={f} />
      <path d="M0-9V9" stroke={INK} strokeWidth="1" />
    </g>
  ),
  planet: (f, k) => (
    <>
      <circle r="7" fill={f} />
      <path d="M-5-2h7M-2 3h7" stroke={k} strokeWidth="1.500" />
      <ellipse rx="12" ry="3.600" transform="rotate(-22)" fill="none" stroke={f} strokeWidth="1.900" />
    </>
  ),
  visor: (f, k) => (
    <>
      <path d="M-11-5H11L10 4H4L0 1.500-4 4h-6z" fill={f} />
      <path d="M-9-1.500H9" stroke={k === "#e11d2e" ? "#fff" : "#e11d2e"} strokeWidth="2.600" />
    </>
  ),
  bolt: (f) => <path d="M3-12-8 2h6L-4 12 8-3H1.500z" fill={f} />,
  card: (f) => (
    <g transform="rotate(10)">
      <rect x="-7" y="-10" width="14" height="20" rx="1.500" fill="#fff" stroke={INK} />
      <path d="M0-6C3-2 5 0 5 2.500 5 5 2 5.500.800 3.500L2 7H-2L-.800 3.500C-2 5.500-5 5-5 2.500-5 0-3-2 0-6z" fill={f} />
    </g>
  ),
  magnet: (f) => (
    <>
      <path d="M-10-9h6V2a4 4 0 0 0 8 0V-9h6V2A10 10 0 0 1-10 2z" fill={f} />
      <path d="M-10-9h6v4h-6zM4-9h6v4H4z" fill="#fff" />
    </>
  ),
  starlord: (f) => (
    <>
      <path d="M-8-10H8L10-1 6 10H-6L-10-1z" fill={f} />
      <path d="M-8-3-2-1.500-3 2-7 1zM8-3 2-1.500 3 2 7 1z" fill="#ff3b30" />
      <path d="M-2.500 5h5l1 5h-7z" fill={INK} />
    </>
  ),
  leaf: (f, k) => (
    <>
      <path d="M0 12C-.5 4-1 0 0-5" stroke="#8a5a34" strokeWidth="3" fill="none" />
      <path d="M0-3C-3-11-9-11-11-9-11-3-6 0 0-1zM0 3C3-4 8-5 11-3 10 3 5 6 0 5z" fill={f} />
      <path d="M-9-8 0-2M9-2 0 4" stroke={k} strokeWidth=".9" />
    </>
  ),
  raccoon: (f) => (
    <>
      <path d="M-10-11-4-8H4l6-3 1 9Q9 8 0 11.500-9 8-11-2z" fill={f} />
      <path d="M-10-2Q-5-6-1 0L-4 4Q-9 4-10-2zM10-2Q5-6 1 0L4 4Q9 4 10-2z" fill={INK} />
      <circle cx="-5" cy="-.5" r="1.300" fill="#fff" />
      <circle cx="5" cy="-.5" r="1.300" fill="#fff" />
      <circle cy="7.500" r="1.900" fill={INK} />
    </>
  ),
  ant: (f) => (
    <>
      <circle cy="-7" r="3" fill={f} />
      <circle r="2.300" fill={f} />
      <ellipse cy="7" rx="3.600" ry="5" fill={f} />
      <path d="M-1-9.500-5-12M1-9.500 5-12M-2-1-8-5M2-1 8-5M-2 .5-9 1M2 .5 9 1M-2 2-8 8M2 2 8 8" stroke={f} strokeWidth="1.500" fill="none" strokeLinecap="round" />
    </>
  ),
  burst: (f) => <polygon points={star(8, 12, 4.200)} fill={f} />,
  devil: (f, k) => (
    <>
      <path d="M-8-12-4.500-7.500Q0-9 4.500-7.500L8-12 10 0Q9 8 0 12-9 8-10 0z" fill={f} />
      <path d="M-7-1.500-1.500 0-3.500 3.500-7 2zM7-1.500 1.500 0 3.500 3.500 7 2z" fill={k} />
    </>
  ),
  skull: (f, k) => (
    <>
      <path d="M0-12C7-12 10-7 10-2 10 2 8 4 6 5V11H-6V5C-8 4-10 2-10-2-10-7-7-12 0-12z" fill={f} />
      <circle cx="-4" cy="-1.500" r="2.700" fill={k} />
      <circle cx="4" cy="-1.500" r="2.700" fill={k} />
      <path d="M0 2 1.500 5h-3zM-2.500 7v4M0 7v4M2.500 7v4" fill={k} stroke={k} strokeWidth="1" />
    </>
  ),
  rider: (_f, k) => (
    <>
      <path d="M0-13C2-9 6-10 6-13 11-9 12-3 10 3L-10 3C-12-3-11-9-6-13-6-10-2-9 0-13z" fill="#ff8a00" />
      <path d="M0-6C5-6 7-3 7 1 7 4 6 5 4.500 6V11h-9V6C-6 5-7 4-7 1-7-3-5-6 0-6z" fill="#fff" />
      <circle cx="-3" cy="1.500" r="2" fill={k} />
      <circle cx="3" cy="1.500" r="2" fill={k} />
      <path d="M-1.700 7.500v3M1.700 7.500v3" stroke={k} strokeWidth="1" />
    </>
  ),
  moon: (f) => <path d="M3-11.500A11.500 11.500 0 1 0 10.500 6 9.500 9.500 0 0 1 3-11.500z" fill={f} />,
  sword: (f) => (
    <g transform="rotate(38)">
      <path d="M0-13 2.200-9V4h-4.400V-9z" fill={f} />
      <path d="M-5.500 4h11v2h-11z" fill={f} />
      <rect x="-1.400" y="6" width="2.800" height="7" rx="1" fill="#8a5a34" />
    </g>
  ),
  bat: (f) => (
    <path d="M0-3 2-7 3-3C6-7 10-6 12-4 10-2 10 1 9 4 7 2 5 2 4 4 2 4 1 6 0 9-1 6-2 4-4 4-5 2-7 2-9 4-10 1-10-2-12-4-10-6-6-7-3-3L-2-7z" fill={f} />
  ),
  sun: (f) => (
    <>
      <polygon points={star(12, 12, 8)} fill={f} />
      <circle r="5.500" fill="#fff" />
    </>
  ),
  rings: (f) => (
    <g fill="none" stroke={f} strokeWidth="2.200">
      <circle cx="-5" cy="-3.500" r="5" />
      <circle cx="5" cy="-3.500" r="5" />
      <circle cy="4.500" r="5" />
    </g>
  ),
  hat: (f, k) => (
    <>
      <path d="M-2-11 4-12 2-8 6 4H-6z" fill={f} />
      <ellipse cy="5.500" rx="12" ry="3.500" fill={f} />
      <path d="M-5.500 2h11" stroke={k} strokeWidth="2" />
    </>
  ),
  clock: (f, k) => (
    <>
      <circle r="11" fill={f} />
      <circle r="8.600" fill={k} />
      <path d="M0-6V0L4.500 3" stroke={f} strokeWidth="2" fill="none" strokeLinecap="round" />
    </>
  ),
  robot: (f) => (
    <>
      <path d="M-9-9-5-6H5L9-9 10 1 5 11H-5L-10 1z" fill={f} />
      <path d="M-7-2-2 0-6 1.500zM7-2 2 0 6 1.500zM-4 5h8L2.500 8h-5z" fill="#ff3b30" />
    </>
  ),
  acorn: (f) => (
    <>
      <path d="M-7-2H7C7 5 3 9 0 12-3 9-7 5-7-2z" fill="#c98b4e" />
      <path d="M-9-2Q-9-8 0-8T9-2zM-1-8l1-4" fill={f} stroke={f} strokeWidth="1.600" />
    </>
  ),
  paw: (f) => (
    <>
      <path d="M0 0C4 0 8 5 7 8.500 6 12 3 10 0 10S-6 12-7 8.500C-8 5-4 0 0 0z" fill={f} />
      <ellipse cx="-8" cy="-2" rx="2.300" ry="3" fill={f} />
      <ellipse cx="-3" cy="-6.500" rx="2.400" ry="3.300" fill={f} />
      <ellipse cx="3" cy="-6.500" rx="2.400" ry="3.300" fill={f} />
      <ellipse cx="8" cy="-2" rx="2.300" ry="3" fill={f} />
    </>
  ),
  pow: (f) => (
    <>
      <polygon points={star(9, 12, 7.500)} fill={f} />
      <polygon points={star(5, 5, 2.100)} fill={INK} />
    </>
  ),
} satisfies Record<string, Draw>;

export type EmblemId = keyof typeof EMBLEMS;
