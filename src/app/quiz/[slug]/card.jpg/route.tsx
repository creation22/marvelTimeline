import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { lettering } from "@/components/quiz/lettering";
import { characterHero } from "@/lib/images";
import { QUIZ_CHARACTERS } from "@/lib/quiz-characters";

/* The 1200x630 link preview for a shared result. All of them are made during the build. */

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return QUIZ_CHARACTERS.map(({ slug }) => ({ slug }));
}

const WIDTH = 1200;
const HEIGHT = 630;
const CARD = 396;
const INK = "#1a1a1a";
/** Sizes on the card are in % of its width, as in quiz-card.module.css */
const u = (n: number) => (n * CARD) / 100;

const font = readFile(join(process.cwd(), "src/assets/SpaceGrotesk-Bold.ttf"));

function background(glow: string) {
  const [cx, cy] = [285, 315];
  const point = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    return `${cx + Math.cos(a) * 1400} ${cy + Math.sin(a) * 1400}`;
  };
  const rays = Array.from({ length: 23 }, (_, i) => `M${cx} ${cy}L${point(i * 16)}L${point(i * 16 + 8)}Z`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
    <defs>
      <linearGradient id="b" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#2a1c5e"/><stop offset="0.7" stop-color="#120e26"/></linearGradient>
      <radialGradient id="g" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="620"><stop offset="0" stop-color="${glow}" stop-opacity="0.7"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#b)"/><path d="${rays}" fill="#fff" fill-opacity="0.055"/><rect width="100%" height="100%" fill="url(#g)"/>
  </svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

/** The portrait, cut the way object-fit: cover and object-position do it on the page */
async function portrait(slug: string, focus: string, width: number, height: number) {
  const image = sharp(join(process.cwd(), "public", characterHero(slug)));
  const { width: w = 1, height: h = 1 } = await image.metadata();
  const scale = Math.max(width / w, height / h);
  const [cw, ch] = [Math.min(w, Math.round(width / scale)), Math.min(h, Math.round(height / scale))];
  const [fx, fy] = focus.split(" ").map((part) => parseFloat(part) / 100);
  const data = await image
    .extract({ left: Math.round((w - cw) * fx), top: Math.round((h - ch) * fy), width: cw, height: ch })
    .resize(width, height, { fit: "fill" })
    .jpeg({ quality: 92 })
    .toBuffer();
  return `data:image/jpeg;base64,${data.toString("base64")}`;
}

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const character = QUIZ_CHARACTERS.find((c) => c.slug === slug);
  if (!character) return new Response(null, { status: 404 });

  const { name, line, color } = character;
  const { words, size } = lettering(name);
  const inner = { width: Math.round(u(91.6)), height: Math.round(u(131.6)) };
  const art = await portrait(slug, character.focus ?? "50% 6%", inner.width, inner.height);

  const png = new ImageResponse(
    (
      <div style={{ display: "flex", alignItems: "center", width: "100%", height: "100%", color: "#fff", fontFamily: "Space Grotesk" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" src={background(color)} width={WIDTH} height={HEIGHT} style={{ position: "absolute", top: 0, left: 0 }} />
        <div
          style={{
            display: "flex",
            width: CARD,
            height: u(140),
            marginLeft: 92,
            flexShrink: 0,
            padding: u(2.6),
            border: `${u(0.8)}px solid ${INK}`,
            borderRadius: u(5),
            background: `linear-gradient(125deg, ${color} 0%, #fff 14%, ${color} 26%, ${color} 44%, #fff 56%, ${color} 66%, ${color} 84%, #fff 94%, ${color} 100%)`,
            boxShadow: "0 10px 34px rgba(0,0,0,0.6)",
            transform: "rotate(-4deg)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              position: "relative",
              width: "100%",
              height: "100%",
              overflow: "hidden",
              border: `${u(0.8)}px solid ${INK}`,
              borderRadius: u(3),
              padding: `0 ${u(4.5)}px ${u(5)}px`,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" src={art} {...inner} style={{ position: "absolute", top: 0, left: 0 }} />
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                ...inner,
                background: "linear-gradient(rgba(13,12,18,0) 40%, rgba(13,12,18,0.95) 91%)",
              }}
            />
            {words.map((word) => (
              <div key={word} style={{ fontSize: u(size), lineHeight: 0.9, letterSpacing: "-0.045em" }}>
                {word}
              </div>
            ))}
            <div style={{ marginTop: u(3), fontSize: u(5), lineHeight: 1.2, color }}>{line}</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", marginLeft: 78, width: 570 }}>
          <div style={{ fontSize: 46, lineHeight: 1 }}>I got</div>
          <div style={{ marginTop: 6, fontSize: Math.min(124, 1000 / name.length), lineHeight: 1, letterSpacing: "-0.045em", whiteSpace: "nowrap", color }}>
            {name}
          </div>
          <div style={{ marginTop: 30, fontSize: 46, lineHeight: 1.12, letterSpacing: "-0.02em" }}>
            Which Marvel character are you?
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 34,
              padding: "14px 26px",
              border: `4px solid ${INK}`,
              background: "#ffd400",
              color: INK,
              fontSize: 32,
            }}
          >
            Take the quiz
          </div>
        </div>
      </div>
    ),
    { width: WIDTH, height: HEIGHT, fonts: [{ name: "Space Grotesk", data: await font, weight: 700, style: "normal" }] }
  );

  // WhatsApp skips large pictures, and as a PNG this would be over 700 KB
  const jpeg = await sharp(Buffer.from(await png.arrayBuffer())).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": "image/jpeg" } });
}
