import type { ReactNode } from "react";

/**
 * The products themselves, drawn in a 64 x 64 box. `a` is the hero's main
 * colour, `b` the second one. `at` is where the hero's emblem goes: x, y, size.
 * `on` is what the emblem sits on when that is not `a`: "b", "tile" (the card
 * behind the drawing) or a colour.
 */
interface ObjectArt {
  draw: (a: string, b: string, variant: number) => ReactNode;
  at?: [number, number, number];
  on?: string;
  /** Drawn over the emblem */
  top?: (a: string, b: string) => ReactNode;
}

const WHITE = "#fff";
const INK = "#1a1a1a";

/** Comic covers get one of three backgrounds, so a row of them does not look copied */
function cover(b: string, variant: number): ReactNode {
  if (variant === 0)
    return <path d="M14 46 50 24v32H14z" fill={b} fillOpacity=".35" stroke="none" />;
  if (variant === 1)
    return (
      <path
        d="M32 35 14 22v6zM32 35 26 8h8zM32 35 50 14v8zM32 35 50 40v8zM32 35 38 56h-8zM32 35 14 44v8z"
        fill={b}
        fillOpacity=".35"
        stroke="none"
      />
    );
  return (
    <g fill={b} fillOpacity=".4" stroke="none">
      {[0, 1, 2, 3, 4].flatMap((x) =>
        [0, 1, 2].map((y) => <circle key={`${x}${y}`} cx={18 + x * 7} cy={40 + y * 6} r={1.2 + y * 0.6} />)
      )}
    </g>
  );
}

const head = (a: string) => (
  <>
    <path d="M22 27c0-7 4-11 10-11s10 4 10 11-4 10-10 10-10-3-10-10z" fill={a} />
    <circle cx="28" cy="28" r="2.300" fill={INK} stroke="none" />
    <circle cx="36" cy="28" r="2.300" fill={INK} stroke="none" />
  </>
);

const tee = (a: string) => (
  <path d="M23 10c2 5 16 5 18 0l15 8-6 13-6-3v27H20V28l-6 3-6-13z" fill={a} />
);

export const OBJECTS = {
  comic: {
    draw: (a, b, v) => (
      <>
        <path d="M18 8h36v50H18z" fill={WHITE} />
        <path d="M14 6h36v50H14z" fill={a} />
        {cover(b, v)}
        <path d="M14 6h36v9H14z" fill={b} />
        <path d="M19 10.500h17M42 10.500h3" strokeWidth="2.500" />
      </>
    ),
    at: [32, 35, 1.25],
  },
  omnibus: {
    draw: (a, b) => (
      <>
        <path d="M10 10 20 5h34v46l-10 7H10z" fill={WHITE} />
        <path d="M46 13l8-7M46 24l8-6M46 35l8-6M46 46l8-6" strokeWidth="1" />
        <path d="M10 12h36v46H10z" fill={a} />
        <path d="M10 12h8v46h-8z" fill={b} />
        <path d="M14 18v10M22 18h20M22 52h20" strokeWidth="2" />
      </>
    ),
    at: [32, 35, 1.05],
  },
  book: {
    draw: (a, b) => (
      <>
        <path d="M16 7h34a2 2 0 0 1 2 2v48H16a5 5 0 0 1-5-5V12a5 5 0 0 1 5-5z" fill={a} />
        <path d="M52 47H16a5 5 0 0 0 0 10h36z" fill={WHITE} />
        <path d="M16 52h33" strokeWidth="1" />
        <path d="M18 7v40" stroke={b} />
        <path d="M24 13h20M28 41h12" stroke={b} strokeWidth="2.500" />
      </>
    ),
    at: [34, 27, 0.95],
  },
  notebook: {
    draw: (a, b) => (
      <>
        <path d="M14 7h34v50H14z" fill={a} />
        <path d="M42 7v50" stroke={b} strokeWidth="3" />
        <path d="M10 14h8M10 23h8M10 32h8M10 41h8M10 50h8" />
        <path d="M54 12v34l-2 6-2-6V12z" fill={b} />
      </>
    ),
    at: [29, 31, 0.85],
  },
  brick: {
    draw: (a) => (
      <>
        <path d="M8 24h48v30H8z" fill={a} />
        <path d="M12 16h9v8h-9zM27.500 16h9v8h-9zM43 16h9v8h-9z" fill={a} />
        <path d="M11 50h42" stroke={INK} strokeOpacity=".25" strokeWidth="3" />
      </>
    ),
    at: [32, 38, 0.95],
  },
  tower: {
    draw: (a, b) => (
      <>
        <path d="M12 26h12v30H12z" fill={b} />
        <path d="M24 12h26v44H24z" fill={a} />
        <path d="M27 6h6v6h-6zM41 6h6v6h-6zM15 20h6v6h-6z" fill={a} />
        <path d="M6 54h52v6H6z" fill="#4caf50" />
        <path d="M16 32h4M16 39h4M16 46h4M29 44h5M40 44h5M29 50h5M40 50h5" stroke="#ffe66b" strokeWidth="3" />
      </>
    ),
    at: [37, 28, 0.85],
  },
  jet: {
    draw: (a, b) => (
      <>
        <path d="M32 3c5 5 7 12 7 20l20 16v8l-20-5v9l7 6v4H18v-4l7-6v-9L5 47v-8l20-16c0-8 2-15 7-20z" fill={a} />
        <path d="M28.500 17c0-5 1.500-8 3.500-10 2 2 3.500 5 3.500 10z" fill="#bdf3ff" />
        <path d="M9 41l10-4M55 41l-10-4" stroke={b} strokeWidth="3" />
        <path d="M27 61v2M37 61v2" stroke="#ff8a00" strokeWidth="4" />
      </>
    ),
    at: [32, 33, 0.62],
  },
  minibuild: {
    draw: (a, b) => (
      <>
        <path d="M6 54h52v6H6z" fill="#4caf50" />
        <path d="M22 41h8v13h-8zM34 41h8v13h-8z" fill={b} />
        <path d="M20 23h24v18H20zM11 24h9v13h-9zM44 24h9v13h-9z" fill={a} />
        <path d="M24 9h16v14H24z" fill={a} />
        <path d="M28 5h8v4h-8z" fill={b} />
        <path d="M28.500 15.500h2M33.500 15.500h2" stroke="#fff" strokeWidth="2.500" />
      </>
    ),
    at: [32, 32, 0.6],
  },
  figure: {
    draw: (a, b) => (
      <>
        <path d="M12 5h40v54H12z" fill={b} />
        <path d="M28 9h8" strokeWidth="3" />
        <path d="M17 14h30v41H17z" fill="#eef4f7" />
        <path d="M27 26h10l6 13-3 2-4-6v19h-3l-1-11-1 11h-3V35l-4 6-3-2z" fill={a} />
        <circle cx="32" cy="21.500" r="4.700" fill={a} />
        <path d="M29.500 21.500h1.500M33 21.500h1.500" stroke={WHITE} />
      </>
    ),
    at: [32, 31.5, 0.3],
  },
  pop: {
    draw: (a, b) => (
      <>
        <path d="M10 10h44v48H10z" fill={b} />
        <path d="M16 16h32v34H16z" fill="#eef4f7" />
        <path d="M25 35h14l3 11-2 4H24l-2-4z" fill={a} />
        {head(a)}
        <path d="M15 54.500h12" strokeWidth="2.500" />
      </>
    ),
    at: [32, 43.500, 0.4],
  },
  statue: {
    draw: (a, b) => (
      <>
        <path d="M14 48h36v9H14z" fill={b} />
        <path d="M19 43h26v5H19z" fill={WHITE} />
        <path d="M20 43c0-12 4-17 12-17s12 5 12 17z" fill={a} />
        <path d="M25 17c0-6 3-9 7-9s7 3 7 9-3 11-7 11-7-5-7-11z" fill={a} />
        <path d="M28 17.500h2.500M33.500 17.500H36" stroke={WHITE} />
      </>
    ),
    at: [32, 36.5, 0.42],
  },
  prop: {
    draw: (_a, b) => (
      <>
        <path d="M14 50h36v8H14z" fill={b} />
        <path d="M32 50v-7" strokeWidth="4" />
        <path d="M8 12l4 3M56 12l-4 3M5 27h5M59 27h-5" strokeWidth="2" />
      </>
    ),
    at: [32, 25, 1.6],
    on: "tile",
  },
  helmet: {
    draw: (a, b) => (
      <>
        <path d="M32 6c14 0 20 9 20 21v16l-8 13H20l-8-13V27C12 15 18 6 32 6z" fill={a} />
        <path d="M18 24l14-5 14 5v15l-6 11H24l-6-11z" fill={b} />
        <path d="M22 30l8 2v3h-8zM42 30l-8 2v3h8z" fill={WHITE} />
        <path d="M27 45h10" />
      </>
    ),
  },
  boardgame: {
    draw: (a, b) => (
      <>
        <path d="M8 18l8-8h40v36l-8 8H8z" fill={b} />
        <path d="M8 18h40v36H8zM48 18l8-8" fill={a} />
        <path d="M14 24h18" stroke={b} strokeWidth="3" />
        <rect x="40" y="42" width="15" height="15" rx="3" fill={WHITE} />
        <path d="M44.500 46.500h0M50.500 52.500h0M47.500 49.500h0" strokeWidth="3" />
      </>
    ),
    at: [26, 40, 0.85],
  },
  cards: {
    draw: (a, b) => (
      <>
        <rect x="9" y="15" width="26" height="38" rx="3" transform="rotate(-16 22 34)" fill={b} />
        <rect x="29" y="15" width="26" height="38" rx="3" transform="rotate(16 42 34)" fill={WHITE} />
        <rect x="18" y="10" width="28" height="42" rx="3" fill={a} />
        <path d="M22 15h6M36 47h6" stroke={b} strokeWidth="2.500" />
      </>
    ),
    at: [32, 31, 0.9],
  },
  chess: {
    draw: (a, b) => (
      <>
        <path d="M6 38h52v18H6z" fill={b} />
        <path d="M6 38h13v9H6zM32 38h13v9H32zM19 47h13v9H19zM45 47h13v9H45z" fill={INK} stroke="none" />
        <path d="M16 38c3-6 3-10 2-14h8c-1 4-1 8 2 14zM36 38c3-8 3-14 2-18h10c-1 4-1 10 2 18z" fill={a} />
        <circle cx="22" cy="20" r="5" fill={a} />
        <path d="M43 8v12M39 12h8" strokeWidth="3" />
      </>
    ),
  },
  game: {
    draw: (a, b) => (
      <>
        <path d="M12 5h40v54H12z" fill={a} />
        <path d="M12 5h40v10H12z" fill="#2b6cff" />
        <path d="M17 10h8" stroke={WHITE} strokeWidth="2.500" />
        <path d="M20 45h24c5 0 7 10 4 11s-6-4-8-4H24c-2 0-5 5-8 4s-1-11 4-11z" fill={b} />
        <path d="M24 46.500v4M22 48.500h4M39 48.500h0M42 48.500h0" strokeWidth="2" />
      </>
    ),
    at: [32, 30, 1],
  },
  bluray: {
    draw: (a, b) => (
      <>
        <circle cx="44" cy="32" r="16" fill="#dfe6ea" />
        <circle cx="44" cy="32" r="4" fill={WHITE} />
        <path d="M8 6h36v52H8z" fill={a} />
        <path d="M8 6h36v8H8z" fill="#2b6cff" />
        <path d="M20 10h12" stroke={WHITE} strokeWidth="2" />
        <path d="M14 50h24" stroke={b} strokeWidth="3" />
      </>
    ),
    at: [26, 32, 1.05],
  },
  vinyl: {
    draw: (a, b) => (
      <>
        <circle cx="40" cy="32" r="20" fill={INK} />
        <circle cx="40" cy="32" r="13" fill="none" stroke="#666" strokeWidth="1" />
        <path d="M6 12h38v40H6z" fill={a} />
        <path d="M6 44h38v8H6z" fill={b} />
      </>
    ),
    at: [25, 28, 1],
  },
  tshirt: { draw: tee, at: [32, 32, 0.85] },
  hoodie: {
    draw: (a, b) => (
      <>
        <path d="M22 16l-11 8-5 26 9 3 5-15v19h24V38l5 15 9-3-5-26-11-8z" fill={a} />
        <path d="M21 17c0-8 5-11 11-11s11 3 11 11c-4 6-18 6-22 0z" fill={b} />
        <path d="M27 17c1-5 9-5 10 0-2 3-8 3-10 0z" fill={INK} />
        <path d="M28 21v7M36 21v7" stroke={WHITE} strokeWidth="1.500" />
        <path d="M25 48h14l3 9H22z" fill={b} />
      </>
    ),
    at: [32, 37, 0.62],
  },
  sweater: {
    draw: (a, b) => (
      <>
        <path d="M23 9c2 4 16 4 18 0l11 6 6 34-9 2-5-20v25H20V31l-5 20-9-2 6-34z" fill={a} />
        <path d="M20 22l4-4 4 4 4-4 4 4 4-4 4 4M20 50l4-4 4 4 4-4 4 4 4-4 4 4" stroke={b} fill="none" />
      </>
    ),
    at: [32, 34, 0.7],
  },
  cap: {
    draw: (a, b) => (
      <>
        <path d="M10 40C10 22 20 14 32 14s22 8 22 26z" fill={a} />
        <path d="M6 40h52c2 6-6 10-26 10S4 46 6 40z" fill={b} />
        <circle cx="32" cy="13" r="2.500" fill={b} />
      </>
    ),
    at: [32, 28.5, 0.75],
  },
  beanie: {
    draw: (a, b) => (
      <>
        <circle cx="32" cy="10" r="6" fill={b} />
        <path d="M11 42c0-18 8-27 21-27s21 9 21 27z" fill={a} />
        <rect x="7" y="40" width="50" height="14" rx="4" fill={b} />
        <path d="M17 44v6M25 44v6M33 44v6M41 44v6M49 44v6" strokeWidth="1.500" />
      </>
    ),
    at: [32, 28, 0.75],
  },
  shorts: {
    draw: (a, b) => (
      <>
        <path d="M12 14h40l4 38H36l-4-18-4 18H8z" fill={a} />
        <path d="M12 14h40v8H12z" fill={b} />
      </>
    ),
    at: [20, 37, 0.55],
  },
  socks: {
    draw: (a, b) => (
      <>
        <path d="M34 6h16v28c0 4 6 8 6 14s-5 9-10 8L34 46z" fill={b} />
        <path d="M14 8h18v28c0 4 8 8 8 14s-6 9-12 7L16 50c-4-2-4-6-2-10z" fill={a} />
        <path d="M14 14h18" strokeWidth="2" />
      </>
    ),
    at: [23, 26, 0.6],
  },
  shoe: {
    draw: (a, b) => (
      <>
        <path d="M6 24c6 4 12 2 14-6l8 2c6 12 14 14 24 16 5 1 6 5 6 10H6z" fill={a} />
        <path d="M5 46h54v6H5z" fill={WHITE} />
        <path d="M27 26l6-3M31 31l6-3M36 35l5-4" strokeWidth="2" />
        <path d="M6 36h10" stroke={b} strokeWidth="4" />
      </>
    ),
    at: [19, 35, 0.5],
  },
  pyjamas: {
    draw: (a, b) => (
      <>
        <path d="M24 6h16l12 6-4 12-5-2v13H21V22l-5 2-4-12z" fill={a} />
        <path d="M21 38h22l2 21H34l-2-13-2 13H19z" fill={b} />
        <path d="M32 7v28" strokeWidth="1.500" />
        <path d="M32 14h0M32 21h0M32 28h0" stroke={WHITE} strokeWidth="3" />
      </>
    ),
    at: [26.5, 19, 0.32],
  },
  backpack: {
    draw: (a, b) => (
      <>
        <path d="M24 12c0-8 16-8 16 0" fill="none" strokeWidth="3" />
        <path d="M6 30h8v20H8c-2 0-2-2-2-4zM58 30h-8v20h6c2 0 2-2 2-4z" fill={b} />
        <path d="M13 26c0-10 6-15 19-15s19 5 19 15v30a2 2 0 0 1-2 2H15a2 2 0 0 1-2-2z" fill={a} />
        <path d="M19 41h26v17H19z" fill={b} />
        <path d="M28 46h8" strokeWidth="2.500" />
      </>
    ),
    at: [32, 27, 0.85],
  },
  wallet: {
    draw: (a, b) => (
      <>
        <path d="M14 14h34v10H14z" fill="#7bc47f" />
        <path d="M6 20h48a3 3 0 0 1 3 3v29a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z" fill={a} />
        <path d="M42 33h17v10H42z" fill={b} />
        <circle cx="48" cy="38" r="1.500" fill={INK} />
      </>
    ),
    at: [24, 38, 0.85],
  },
  keychain: {
    draw: (a, b) => (
      <>
        <circle cx="32" cy="13" r="8" fill="none" strokeWidth="3.500" stroke={INK} />
        <path d="M32 21v6" strokeWidth="3" />
        <circle cx="32" cy="42" r="17" fill={a} />
        <circle cx="32" cy="42" r="13.500" fill="none" stroke={b} strokeWidth="1.500" />
      </>
    ),
    at: [32, 42, 0.9],
  },
  badge: {
    draw: (a, b) => (
      <>
        <circle cx="42" cy="22" r="15" fill={b} />
        <circle cx="27" cy="36" r="20" fill={a} />
        <path d="M14 28c3-7 8-9 13-9" stroke={WHITE} fill="none" />
      </>
    ),
    at: [27, 37, 1],
  },
  watch: {
    draw: (a, b) => (
      <>
        <path d="M23 4h18l2 14H21zM21 46h22l-2 14H23z" fill={b} />
        <circle cx="32" cy="32" r="18" fill={a} />
        <circle cx="32" cy="32" r="14" fill={WHITE} />
        <path d="M50 29h4v6h-4" fill={b} />
      </>
    ),
    at: [32, 32, 0.8],
    on: WHITE,
    top: () => <path d="M32 24v8l6 4" strokeWidth="2.500" fill="none" />,
  },
  necklace: {
    draw: (a, b) => (
      <>
        <path d="M10 6c0 22 8 28 22 30C46 34 54 28 54 6" fill="none" stroke={INK} strokeWidth="2.500" strokeDasharray="4 2" />
        <circle cx="32" cy="45" r="13" fill={a} />
        <circle cx="32" cy="33" r="2.500" fill={b} />
      </>
    ),
    at: [32, 45, 0.8],
  },
  ring: {
    draw: (a, b) => (
      <>
        <circle cx="32" cy="40" r="17" fill="none" strokeWidth="9" />
        <circle cx="32" cy="40" r="17" fill="none" stroke={b} strokeWidth="5" />
        <circle cx="32" cy="18" r="11" fill={a} />
      </>
    ),
    at: [32, 18, 0.65],
  },
  tie: {
    draw: (a, b) => (
      <>
        <path d="M12 6l20 8 20-8v12L38 22 32 14l-6 8-14-4z" fill={WHITE} />
        <path d="M27 14h10l-2 8 7 26-10 11-10-11 7-26z" fill={a} />
        <path d="M27 30l9-4M25 40l13-6" stroke={b} strokeWidth="2.500" />
      </>
    ),
    at: [32, 46, 0.45],
  },
  glasses: {
    draw: (a, b) => (
      <>
        <path d="M6 24h52" strokeWidth="5" />
        <path d="M6 24h22v10c0 12-20 12-21 0zM36 24h22l-1 10c-1 12-21 12-21 0z" fill={a} />
        <path d="M11 30l5-4M41 30l5-4" stroke={b} strokeWidth="3" />
      </>
    ),
  },
  phone: {
    draw: (a, b) => (
      <>
        <rect x="17" y="4" width="30" height="56" rx="6" fill={a} />
        <rect x="21" y="8" width="11" height="11" rx="3" fill={b} />
        <circle cx="26.500" cy="13.500" r="2.500" fill={INK} />
      </>
    ),
    at: [32, 38, 0.95],
  },
  headphones: {
    draw: (a, b) => (
      <>
        <path d="M12 40V32a20 20 0 0 1 40 0v8" fill="none" strokeWidth="9" />
        <path d="M12 40V32a20 20 0 0 1 40 0v8" fill="none" stroke={b} strokeWidth="5" />
        <rect x="5" y="34" width="15" height="22" rx="5" fill={a} />
        <rect x="44" y="34" width="15" height="22" rx="5" fill={a} />
      </>
    ),
    at: [32, 42, 0.7],
    on: "tile",
  },
  speaker: {
    draw: (a, b) => (
      <>
        <rect x="13" y="5" width="38" height="54" rx="6" fill={a} />
        <circle cx="32" cy="39" r="14" fill={b} />
        <circle cx="32" cy="16" r="5" fill={b} />
      </>
    ),
    at: [32, 39, 0.75],
    on: "b",
  },
  suitcase: {
    draw: (a, b) => (
      <>
        <path d="M24 14V5h16v9" fill="none" strokeWidth="3.500" />
        <rect x="11" y="14" width="42" height="42" rx="5" fill={a} />
        <path d="M19 14v42M45 14v42" stroke={b} strokeWidth="3" />
        <path d="M18 59h4M42 59h4" strokeWidth="4" />
      </>
    ),
    at: [32, 35, 0.8],
  },
  umbrella: {
    draw: (a, b) => (
      <>
        <path d="M32 8v42c0 8 10 8 10 1" fill="none" strokeWidth="3" />
        <path d="M5 34C5 18 17 8 32 8s27 10 27 26c-4-5-10-5-13.500 0-3.500-5-10-5-13.500 0-3.500-5-10-5-13.500 0C15 29 9 29 5 34z" fill={a} />
        <path d="M32 8c-8 6-13 14-13.500 26M32 8c8 6 13 14 13.500 26" fill="none" stroke={b} />
      </>
    ),
    at: [32, 21, 0.6],
  },
  poster: {
    draw: (a, b, v) => (
      <>
        <path d="M12 8h40v50H12z" fill={INK} />
        <path d="M15 11h34v44H15z" fill={a} />
        <g transform="translate(0 -1)">{cover(b, v)}</g>
        <path d="M24 8l8-5 8 5" fill="none" strokeWidth="2" />
        <path d="M22 50h20" stroke={b} strokeWidth="3" />
      </>
    ),
    at: [32, 30, 1.25],
  },
  mug: {
    draw: (a, b) => (
      <>
        <path d="M46 24h5c9 0 9 20 0 20h-5" fill="none" strokeWidth="5" />
        <path d="M10 18h37v30a7 7 0 0 1-7 7H17a7 7 0 0 1-7-7z" fill={a} />
        <path d="M10 18h37v5H10z" fill={b} />
        <path d="M20 12c-3-3 3-4 0-8M30 12c-3-3 3-4 0-8" fill="none" strokeWidth="2" />
      </>
    ),
    at: [28.5, 38, 0.95],
  },
  bottle: {
    draw: (a, b) => (
      <>
        <path d="M25 4h14v9H25z" fill={b} />
        <path d="M22 13h20l4 9v33a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4V22z" fill={a} />
        <path d="M18 50h28" stroke={b} strokeWidth="3" />
      </>
    ),
    at: [32, 35, 0.85],
  },
  glass: {
    draw: (a, b) => (
      <>
        <path d="M14 8h36l-5 50H19z" fill="#e6f5fb" />
        <path d="M16 22h32l-3.500 36h-25z" fill={b} />
      </>
    ),
    at: [32, 38, 0.85],
    on: "b",
  },
  lunchbox: {
    draw: (a, b) => (
      <>
        <path d="M22 18V9h20v9" fill="none" strokeWidth="4" />
        <path d="M7 30c0-8 4-12 10-12h30c6 0 10 4 10 12v25H7z" fill={a} />
        <path d="M7 34h50" stroke={b} strokeWidth="3" />
        <path d="M18 30v8M46 30v8" strokeWidth="4" />
      </>
    ),
    at: [32, 44, 0.65],
  },
  plate: {
    draw: (a, b) => (
      <>
        <circle cx="32" cy="32" r="26" fill={a} />
        <circle cx="32" cy="32" r="19" fill={b} />
        <path d="M13 32h38M32 13v38M19 19v26M45 19v26M19 19h26M19 45h26" strokeWidth="1.500" />
      </>
    ),
    at: [32, 32, 1.1],
    on: "b",
  },
  apron: {
    draw: (a, b) => (
      <>
        <path d="M22 14c0-12 20-12 20 0" fill="none" strokeWidth="2.500" />
        <path d="M21 14h22v12l10 6v26H11V32l10-6z" fill={a} />
        <path d="M20 44h24v9H20z" fill={b} />
      </>
    ),
    at: [32, 30, 0.75],
  },
  lamp: {
    draw: (a, b) => (
      <>
        <path d="M5 20l5 2M7 8l5 5M59 20l-5 2M57 8l-5 5M32 2v4" strokeWidth="2" />
        <circle cx="32" cy="29" r="18" fill={a} />
        <circle cx="32" cy="29" r="14.500" fill={WHITE} fillOpacity=".25" stroke="none" />
        <path d="M20 49h24v9H20z" fill={b} />
      </>
    ),
    at: [32, 29, 1.05],
  },
  pillow: {
    draw: (a, b) => (
      <>
        <path d="M9 11c12 4 34 4 46 0 4 12 4 30 0 42-12-4-34-4-46 0-4-12-4-30 0-42z" fill={a} />
        <path d="M14 17c10 3 26 3 36 0 3 9 3 21 0 30-10-3-26-3-36 0-3-9-3-21 0-30z" fill="none" stroke={b} strokeWidth="1.500" strokeDasharray="3 3" />
      </>
    ),
    at: [32, 32, 1.1],
  },
  bed: {
    draw: (a, b) => (
      <>
        <path d="M6 10h52v48H6z" fill="#a8744a" />
        <path d="M10 16h20v13H10zM34 16h20v13H34z" fill={WHITE} />
        <path d="M6 27h52v31H6z" fill={a} />
        <path d="M6 27h52v7H6z" fill={b} />
      </>
    ),
    at: [32, 46, 0.8],
  },
  blanket: {
    draw: (a, b) => (
      <>
        <path d="M8 10h44v38H8z" fill={a} />
        <path d="M52 48V34L38 48z" fill={b} />
        <path d="M10 48v7M17 48v7M24 48v7M31 48v7M38 48v7" strokeWidth="2" />
        <path d="M8 16h44" stroke={b} strokeWidth="3" />
      </>
    ),
    at: [27, 32, 0.95],
  },
  mat: {
    draw: (a, b) => (
      <>
        <path d="M5 16h54v32H5z" fill={a} />
        <path d="M10 21h44v22H10z" fill="none" stroke={b} />
        <path d="M5 20H2M5 28H2M5 36H2M5 44H2M59 20h3M59 28h3M59 36h3M59 44h3" strokeWidth="2" />
      </>
    ),
    at: [32, 32, 0.8],
  },
  clock: {
    draw: (a, b) => (
      <>
        <circle cx="32" cy="32" r="27" fill={b} />
        <circle cx="32" cy="32" r="21" fill={a} />
        <path d="M32 13v4M32 47v4M13 32h4M47 32h4" stroke={WHITE} strokeWidth="2.500" />
      </>
    ),
    at: [32, 32, 0.85],
    top: () => <path d="M32 19v13l9 5" fill="none" strokeWidth="3" />,
  },
  puzzle: {
    draw: (a, b) => (
      <>
        <path d="M8 8h48v48H8z" fill={a} />
        <path d="M32 32h24v24H32z" fill={b} />
        <path d="M32 8v8c6-3 6 9 0 6v10c-3 6 9 6 6 0h18M8 32h8c-3-6 9-6 6 0h10v8c6-3 6 9 0 6v10" fill="none" strokeWidth="2" />
      </>
    ),
    at: [20, 20, 0.6],
  },
  calendar: {
    draw: (a, b) => (
      <>
        <path d="M9 11h46v47H9z" fill={WHITE} />
        <path d="M9 11h46v27H9z" fill={a} />
        <path d="M20 6v9M44 6v9" strokeWidth="4" />
        <path d="M16 45h0M24 45h0M32 45h0M40 45h0M48 45h0M16 52h0M24 52h0M32 52h0M40 52h0" strokeWidth="4" />
        <path d="M48 52h0" stroke={b} strokeWidth="5" />
      </>
    ),
    at: [32, 26, 0.85],
  },
  bookends: {
    draw: (a, b) => (
      <>
        <path d="M6 14h6v40h8v5H6zM58 14h-6v40h-8v5h14z" fill={a} />
        <path d="M16 18h9v36h-9z" fill={b} />
        <path d="M25 12h8v42h-8z" fill="#2b6cff" />
        <path d="M33 20h7v34h-7z" fill={WHITE} />
        <path d="M40 15h8v39h-8z" fill="#e11d2e" />
      </>
    ),
  },
  bookmark: {
    draw: (a, b) => (
      <>
        <path d="M20 12h24v48L32 50 20 60z" fill={a} />
        <path d="M32 12c-6-9 8-10 10-5" fill="none" stroke={b} strokeWidth="3" />
        <path d="M20 18h24" stroke={b} strokeWidth="2.500" />
      </>
    ),
    at: [32, 33, 0.8],
  },
  piggy: {
    draw: (a, b) => (
      <>
        <path d="M17 48h7v9h-7zM40 48h7v9h-7z" fill={b} />
        <path d="M10 34c0-12 10-18 23-18 4 0 8 1 11 3l8-4-1 9c3 2 4 5 4 7h4v10h-6c-4 7-11 11-20 11-14 0-23-7-23-18z" fill={a} />
        <path d="M27 21h12" strokeWidth="3.500" />
        <circle cx="46" cy="30" r="1.800" fill={INK} />
        <circle cx="33" cy="8" r="5" fill="#ffd400" />
      </>
    ),
    at: [28, 37, 0.65],
  },
  car: {
    draw: (a, b) => (
      <>
        <path d="M4 34l10-3 8-13h20l9 13 8 4v11H4z" fill={a} />
        <path d="M19 31l6-9h7v9zM36 22h5l6 9H36z" fill="#e6f5fb" />
        <path d="M4 40h55" stroke={b} strokeWidth="3" />
        <circle cx="17" cy="47" r="7" fill={INK} />
        <circle cx="47" cy="47" r="7" fill={INK} />
        <circle cx="17" cy="47" r="2.500" fill={b} />
        <circle cx="47" cy="47" r="2.500" fill={b} />
      </>
    ),
    at: [32, 38, 0.4],
  },
  dog: {
    draw: (a, b) => (
      <>
        <path d="M14 10l10 6h16l10-6 3 18-5 4c0 9-6 14-16 14S16 41 16 32l-5-4z" fill="#d9a066" />
        <circle cx="25" cy="28" r="2.200" fill={INK} />
        <circle cx="39" cy="28" r="2.200" fill={INK} />
        <path d="M29 34h6l-3 4z" fill={INK} />
        <path d="M14 45c10 4 26 4 36 0l5 14H9z" fill={a} />
        <path d="M14 45c10 4 26 4 36 0" stroke={b} strokeWidth="3" fill="none" />
      </>
    ),
    at: [32, 54, 0.4],
  },
  plush: {
    draw: (a, b) => (
      <>
        <circle cx="17" cy="14" r="7" fill={b} />
        <circle cx="47" cy="14" r="7" fill={b} />
        <path d="M14 42c0-8 8-11 18-11s18 3 18 11-6 17-18 17-18-9-18-17z" fill={a} />
        <path d="M13 24c0-11 8-16 19-16s19 5 19 16-8 15-19 15-19-4-19-15z" fill={a} />
        <circle cx="25" cy="23" r="2.500" fill={INK} />
        <circle cx="39" cy="23" r="2.500" fill={INK} />
        <path d="M28 29q4 4 8 0" fill="none" />
      </>
    ),
    at: [32, 49, 0.55],
  },
  toy: {
    draw: (a, b) => (
      <>
        <path d="M8 22h48v34H8z" fill={a} />
        <path d="M5 14h54v10H5z" fill={b} />
        <path d="M32 14c-4-12-18-9-12 0M32 14c4-12 18-9 12 0" fill="none" strokeWidth="3" />
      </>
    ),
    at: [32, 40, 0.95],
  },
  gift: {
    draw: (a, b) => (
      <>
        <path d="M9 24h46v34H9z" fill={a} />
        <path d="M6 15h52v10H6z" fill={a} />
        <path d="M29 15h6v43h-6z" fill={b} />
        <path d="M32 15c-4-13-19-10-13 0M32 15c4-13 19-10 13 0" fill="none" strokeWidth="3" />
      </>
    ),
    at: [32, 41, 0.65],
    on: "b",
  },
  tent: {
    draw: (a, b) => (
      <>
        <path d="M32 8 58 56H6z" fill={a} />
        <path d="M32 30 43 56H21z" fill={INK} />
        <path d="M32 8V3l9 2-9 3" fill={b} />
      </>
    ),
    at: [32, 24, 0.5],
  },
  walkie: {
    draw: (a, b) => (
      <>
        <path d="M22 18V4" strokeWidth="5" />
        <rect x="17" y="16" width="30" height="44" rx="5" fill={a} />
        <path d="M22 21h20v10H22z" fill="#bdf3ff" />
        <path d="M24 53h16M24 57h16" stroke={b} />
      </>
    ),
    at: [32, 42, 0.65],
  },
  costume: {
    draw: (a, b) => (
      <>
        <path d="M20 14 6 58h52L44 14z" fill={b} />
        <path d="M23 20h18l8 18-5 3-4-7v24H33V46h-2v12h-7V34l-4 7-5-3z" fill={a} />
        <circle cx="32" cy="12" r="8" fill={a} />
        <path d="M27 11.500h4v2.500h-3zM37 11.500h-4v2.500h3z" fill={WHITE} strokeWidth="1" />
      </>
    ),
    at: [32, 29, 0.48],
  },
  mask: {
    draw: (a, b) => (
      <>
        <path d="M6 20c16-8 36-8 52 0 2 20-8 30-18 26-4-2-6-5-8-5s-4 3-8 5C14 50 4 40 6 20z" fill={a} />
        <path d="M14 28c6-3 11-1 13 6-7 4-12 1-13-6zM50 28c-6-3-11-1-13 6 7 4 12 1 13-6z" fill={WHITE} />
        <path d="M6 22 1 16M58 22l5-6" stroke={b} strokeWidth="3.500" />
      </>
    ),
    at: [32, 25, 0.4],
  },
  balloons: {
    draw: (a, b) => (
      <>
        <path d="M22 38c2 8 6 12 10 22M45 34c-2 10-8 14-13 26" fill="none" strokeWidth="1.500" />
        <ellipse cx="45" cy="20" rx="13" ry="15" fill={b} />
        <ellipse cx="22" cy="23" rx="15" ry="17" fill={a} />
      </>
    ),
    at: [22, 23, 0.8],
  },
  cake: {
    draw: (a, b) => (
      <>
        <path d="M32 15V8" strokeWidth="2.500" />
        <path d="M18 34h28v12H18z" fill={b} />
        <path d="M10 44h44v14H10z" fill={a} />
        <path d="M10 48c4 5 7 5 11 0 4 5 7 5 11 0 4 5 7 5 11 0 4 5 7 5 11 0" fill="none" stroke={WHITE} strokeWidth="3" />
      </>
    ),
    at: [32, 20, 1],
    on: "tile",
  },
  ornament: {
    draw: (a, b) => (
      <>
        <path d="M32 2v6" />
        <path d="M27 8h10v7H27z" fill="#ffd400" />
        <circle cx="32" cy="36" r="22" fill={a} />
        <path d="M11 30c12 6 30 6 42 0M11 43c12 6 30 6 42 0" fill="none" stroke={b} strokeWidth="2" />
      </>
    ),
    at: [32, 37, 1],
  },
  stocking: {
    draw: (a, b) => (
      <>
        <path d="M20 14h22v24c0 4 12 5 12 13 0 6-5 8-11 8-12 0-23-4-23-14z" fill={a} />
        <rect x="16" y="6" width="30" height="12" rx="3" fill={WHITE} />
        <path d="M44 41c5 2 10 4 10 10 0 6-5 8-11 8" fill={b} />
      </>
    ),
    at: [31, 30, 0.7],
  },
  advent: {
    draw: (a, b) => (
      <>
        <path d="M8 8h48v50H8z" fill={a} />
        <path d="M13 13h11v11H13zM40 13h11v11H40zM13 42h11v11H13zM40 42h11v11H40z" fill={WHITE} />
        <path d="M26.500 42h11v11h-11z" fill={b} />
        <path d="M18 19h1M45 19h1M18 48h1M45 48h1M32 48h0" strokeWidth="3" />
      </>
    ),
    at: [32, 29, 0.85],
  },
  box: {
    draw: (a, b) => (
      <>
        <path d="M6 22h52v34H6z" fill={WHITE} />
        <path d="M11 16h8v12h-8zM20 12h8v16h-8zM29 16h8v12h-8z" fill={a} />
        <path d="M38 13h8v15h-8zM47 16h7v12h-7z" fill={b} />
        <path d="M6 26h52v30H6z" fill="#d9a066" />
        <path d="M25 34h14" strokeWidth="5" />
      </>
    ),
    at: [32, 46, 0.5],
    on: "#d9a066",
  },
  display: {
    draw: (_a, b) => (
      <>
        <path d="M8 6h48v44H8z" fill="#e6f5fb" />
        <path d="M5 50h54v8H5z" fill={b} />
        <path d="M14 22 24 10M14 30 31 10" stroke={WHITE} strokeWidth="3" />
      </>
    ),
    at: [32, 32, 1.1],
    on: "#e6f5fb",
  },
  shelf: {
    draw: (a, b) => (
      <>
        <path d="M6 6h52v52H6z" fill="#a8744a" />
        <path d="M10 10h44v19H10zM10 34h44v20H10z" fill="#f6e7d2" />
        <path d="M14 14h9v15h-9zM41 14h9v15h-9zM27 38h10v16H27z" fill={a} />
        <path d="M27 14h10v15H27zM14 38h9v16h-9zM41 38h9v16h-9z" fill={b} />
      </>
    ),
  },
  stand: {
    draw: (a, b) => (
      <>
        <path d="M10 56h44" strokeWidth="5" />
        <path d="M32 56V40" strokeWidth="4" />
        <path d="M28 18h9l9 2-2 5-8-2 2 10 7 8-4 4-9-9-8 6-4-4 8-8-2-5-8 3-3-5z" fill={a} />
        <circle cx="30" cy="12" r="6" fill={b} />
      </>
    ),
  },
  bulb: {
    draw: (_a, b) => (
      <>
        <path d="M6 24l5 1M58 24l-5 1M12 8l4 4M52 8l-4 4M32 1v5" strokeWidth="2" />
        <path d="M32 9c11 0 17 8 17 16 0 10-8 12-9 21H24c-1-9-9-11-9-21 0-8 6-16 17-16z" fill="#ffe66b" />
        <path d="M24 46h16v10a3 3 0 0 1-3 3H27a3 3 0 0 1-3-3z" fill={b} />
        <path d="M24 51h16" />
      </>
    ),
    at: [32, 26, 0.85],
    on: "#ffe66b",
  },
  robotcar: {
    draw: (a, b) => (
      <>
        <path d="M40 24 52 4" strokeWidth="3" />
        <circle cx="53" cy="5" r="3" fill={b} />
        <path d="M6 24h52v20H6z" fill={a} />
        <path d="M14 14h26l4 10H10z" fill={b} />
        <circle cx="16" cy="46" r="10" fill={INK} />
        <circle cx="48" cy="46" r="10" fill={INK} />
        <circle cx="16" cy="46" r="4" fill={b} />
        <circle cx="48" cy="46" r="4" fill={b} />
      </>
    ),
    at: [32, 34, 0.55],
  },
  blaster: {
    draw: (a, b) => (
      <>
        <path d="M6 20h44v15H30l-4 4h-4l-4 17H8l4-20H6z" fill={a} />
        <path d="M50 23h8v9h-8z" fill={b} />
        <path d="M12 14h24v6H12z" fill={b} />
      </>
    ),
    at: [24, 27.5, 0.5],
  },
  pencils: {
    draw: (a, b) => (
      <>
        <path d="M16 26V10l4-6 4 6v16zM28 26V8l4-6 4 6v18z" fill="#ffd400" />
        <path d="M40 26V10l4-6 4 6v16z" fill={b} />
        <path d="M12 24h40l-3 35H15z" fill={a} />
      </>
    ),
    at: [32, 41, 0.9],
  },
  neon: {
    draw: (_a, b) => (
      <>
        <path d="M20 4v8M44 4v8" />
        <rect x="5" y="12" width="54" height="42" rx="6" fill="#26223a" />
        <rect x="10" y="17" width="44" height="32" rx="4" fill="none" stroke={b} strokeWidth="2.500" />
      </>
    ),
    at: [32, 33, 1],
    on: "#26223a",
  },
} satisfies Record<string, ObjectArt>;

export type ObjectId = keyof typeof OBJECTS;
export const objectArt = (id: ObjectId): ObjectArt => OBJECTS[id];
