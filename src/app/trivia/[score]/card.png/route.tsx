import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { textOn } from "@/components/lore/lore-colors";
import { EXAM_LENGTH, parseScore, rankFor, SCORES } from "@/lib/trivia";

/* The 1200x630 score card: link preview, download and share picture. All of them are made during the build. */

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return SCORES.map((score) => ({ score: String(score) }));
}

const WIDTH = 1200;
const HEIGHT = 630;
const INK = "#1a1a1a";

const font = readFile(join(process.cwd(), "src/assets/SpaceGrotesk-Bold.ttf"));

/** Same night sky and rays as the character quiz cards */
function background(glow: string) {
  const [cx, cy] = [300, 315];
  const point = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    return `${cx + Math.cos(a) * 1400} ${cy + Math.sin(a) * 1400}`;
  };
  const rays = Array.from({ length: 23 }, (_, i) => `M${cx} ${cy}L${point(i * 16)}L${point(i * 16 + 8)}Z`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
    <defs>
      <linearGradient id="b" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#2a1c5e"/><stop offset="0.7" stop-color="#120e26"/></linearGradient>
      <radialGradient id="g" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="560"><stop offset="0" stop-color="${glow}" stop-opacity="0.55"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#b)"/><path d="${rays}" fill="#fff" fill-opacity="0.055"/><rect width="100%" height="100%" fill="url(#g)"/>
  </svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

export async function GET(_: Request, { params }: { params: Promise<{ score: string }> }) {
  const score = parseScore((await params).score);
  if (score === null) return new Response(null, { status: 404 });
  const rank = rankFor(score);

  const png = new ImageResponse(
    (
      <div style={{ display: "flex", alignItems: "center", width: "100%", height: "100%", color: "#fff", fontFamily: "Space Grotesk" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" src={background(rank.color)} width={WIDTH} height={HEIGHT} style={{ position: "absolute", top: 0, left: 0 }} />

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 520, flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "flex-end", lineHeight: 1, letterSpacing: "-0.05em" }}>
            <span style={{ fontSize: 250, color: rank.color }}>{score}</span>
            <span style={{ fontSize: 110, marginBottom: 26, marginLeft: 8 }}>/{EXAM_LENGTH}</span>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 28 }}>
            {Array.from({ length: EXAM_LENGTH }, (_, i) => (
              <div
                key={i}
                style={{
                  width: 30,
                  height: 30,
                  border: "4px solid #fff",
                  background: i < score ? rank.color : "transparent",
                }}
              />
            ))}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", width: 600 }}>
          <div style={{ fontSize: 34, letterSpacing: "0.08em", color: "rgba(255,255,255,0.8)" }}>MARVEL EXAM</div>
          <div
            style={{
              display: "flex",
              marginTop: 14,
              padding: "6px 18px",
              border: `4px solid ${INK}`,
              background: rank.color,
              color: textOn(rank.color),
              fontSize: rank.title.length > 16 ? 56 : 72,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            {rank.title}
          </div>
          <div style={{ marginTop: 24, fontSize: 38, lineHeight: 1.15, letterSpacing: "-0.01em", maxWidth: 560 }}>
            Can you beat my score?
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 30,
              padding: "12px 24px",
              border: `4px solid ${INK}`,
              background: "#c8ff00",
              color: INK,
              fontSize: 30,
            }}
          >
            marveltimeline.space/trivia
          </div>
        </div>
      </div>
    ),
    { width: WIDTH, height: HEIGHT, fonts: [{ name: "Space Grotesk", data: await font, weight: 700, style: "normal" }] }
  );

  // Flat colours only, so a PNG stays small enough for WhatsApp previews without a JPEG step
  return png;
}
