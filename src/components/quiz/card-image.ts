import { characterHero } from "@/lib/images";
import type { CardResult } from "./QuizCard";
import { lettering } from "./lettering";
import { TRAIT_LOOKS } from "./traits";
import type { PictureType } from "./useCardPicture";

/* The same card as QuizCard, drawn on a canvas. Keep the numbers here in step with quiz-card.module.css. */

/** 4:5 is the tallest picture social feeds show without cutting it */
const WIDTH = 1080;
const HEIGHT = 1350;
const CARD = 880;
const INK = "#1a1a1a";

type Ctx = CanvasRenderingContext2D;

/** Sizes are in % of the card's width, like cqw in the CSS */
const u = (n: number) => (n * CARD) / 100;

/** On a weak connection a request can hang without an error. Stop waiting, so that the person can try again. */
const IMAGE_LIMIT = 20_000;
/** The card can be drawn without its own fonts */
const FONT_LIMIT = 5_000;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const fail = () => {
      clearTimeout(timer);
      reject(new Error(`Could not load ${src.slice(0, 80)}`));
    };
    const timer = setTimeout(() => {
      fail();
      // Ends the request, so that the next try starts a new one
      img.src = "";
    }, IMAGE_LIMIT);
    img.onload = () => {
      clearTimeout(timer);
      resolve(img);
    };
    img.onerror = fail;
    img.src = src;
  });
}

const loadFont = (font: string) =>
  Promise.race([
    document.fonts.load(font).catch(() => undefined),
    new Promise<void>((resolve) => setTimeout(resolve, FONT_LIMIT)),
  ]);

/** color-mix(in srgb, hero 16%, #0d0c12), which older browsers cannot do */
function darken(hex: string, alpha = 1) {
  const base = [0x0d, 0x0c, 0x12];
  const mixed = base.map((b, i) => Math.round(parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) * 0.16 + b * 0.84));
  return `rgba(${mixed.join(",")},${alpha})`;
}

/** Same start and end points as a CSS linear-gradient at this angle */
function cssGradient(ctx: Ctx, angle: number, x: number, y: number, w: number, h: number) {
  const a = (angle * Math.PI) / 180;
  const half = (Math.abs(w * Math.sin(a)) + Math.abs(h * Math.cos(a))) / 2;
  const [cx, cy] = [x + w / 2, y + h / 2];
  const [dx, dy] = [Math.sin(a) * half, -Math.cos(a) * half];
  return ctx.createLinearGradient(cx - dx, cy - dy, cx + dx, cy + dy);
}

function box(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  // roundRect is missing before Safari 16
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** An ink box with a smaller coloured box inside it: a CSS border */
function borderedBox(ctx: Ctx, x: number, y: number, w: number, h: number, r: number, border: number, fill: string | CanvasGradient) {
  box(ctx, x, y, w, h, r);
  ctx.fillStyle = INK;
  ctx.fill();
  box(ctx, x + border, y + border, w - border * 2, h - border * 2, Math.max(0, r - border));
  ctx.fillStyle = fill;
  ctx.fill();
}

/** Canvas places text by its baseline. This is where that is for a CSS line box starting at `top`. */
function baseline(ctx: Ctx, top: number, lineHeight: number) {
  const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = ctx.measureText("H");
  return top + (lineHeight + up - down) / 2;
}

function setFont(ctx: Ctx, weight: number, size: number, family: string, spacing = 0) {
  ctx.font = `${weight} ${size}px ${family}`;
  // Browsers without letterSpacing draw slightly wider text
  ctx.letterSpacing = `${spacing * size}px`;
}

function wrap(ctx: Ctx, text: string, width: number) {
  const lines: string[] = [];
  for (const word of text.split(" ")) {
    const longer = lines.length ? `${lines[lines.length - 1]} ${word}` : word;
    if (lines.length && ctx.measureText(longer).width <= width) lines[lines.length - 1] = longer;
    else lines.push(word);
  }
  return lines;
}

function ellipsis(ctx: Ctx, text: string, width: number) {
  if (ctx.measureText(text).width <= width) return text;
  const letters = Array.from(text);
  while (letters.length && ctx.measureText(`${letters.join("")}…`).width > width) letters.pop();
  return `${letters.join("")}…`;
}

function drawBackground(ctx: Ctx, hero: string) {
  const base = cssGradient(ctx, 160, 0, 0, WIDTH, HEIGHT);
  base.addColorStop(0, "#2a1c5e");
  base.addColorStop(0.62, "#120e26");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  const [cx, cy] = [WIDTH / 2, HEIGHT * 0.42];
  ctx.fillStyle = "rgba(255,255,255,0.055)";
  for (let deg = 4; deg < 364; deg += 16) {
    const [from, to] = [deg, deg + 8].map((d) => (d * Math.PI) / 180);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, HEIGHT, from, to);
    ctx.fill();
  }

  const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, HEIGHT * 0.62);
  glow.addColorStop(0, hero);
  glow.addColorStop(1, `${hero}00`);
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.globalAlpha = 1;
}

function drawArt(ctx: Ctx, img: HTMLImageElement, focus: string, x: number, y: number, w: number, h: number, hero: string) {
  // object-fit: cover with object-position
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const [sw, sh] = [w / scale, h / scale];
  const [fx, fy] = focus.split(" ").map((part) => parseFloat(part) / 100);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, (img.naturalWidth - sw) * fx, (img.naturalHeight - sh) * fy, sw, sh, x, y, w, h);

  const foil = cssGradient(ctx, 115, x, y, w * 2.2, h * 2.2);
  const rainbow = ["#ff5fa8", "#ffd24d", "#5dffb0", "#4dd2ff", "#a56bff"];
  for (let i = 0; i * 0.07 <= 1; i++) foil.addColorStop(i * 0.07, rainbow[i % rainbow.length]);
  ctx.globalAlpha = 0.22;
  ctx.globalCompositeOperation = "overlay";
  ctx.fillStyle = foil;
  ctx.fillRect(x, y, w, h);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";

  const fadeTop = y + h * 0.45;
  const fade = ctx.createLinearGradient(0, fadeTop, 0, y + h);
  fade.addColorStop(0, darken(hero, 0));
  fade.addColorStop(0.92, darken(hero));
  ctx.fillStyle = fade;
  ctx.fillRect(x, fadeTop, w, y + h - fadeTop + 2);
}

/**
 * Draws the finished card.
 * `icons` are the <svg> elements of the four traits on the card, in the same order.
 */
export async function drawCardImage({ character, match, levels, number, total }: CardResult, owner: string, icons: SVGElement[], type: PictureType) {
  const hero = character.color;
  const stats = levels.slice(0, 4);

  // next/font renames the families, so read the real names from the page
  const page = getComputedStyle(icons[0]);
  const body = page.fontFamily;
  const display = `${page.getPropertyValue("--font-display") || page.getPropertyValue("--font-space")}, system-ui, sans-serif`;

  const [art, ...iconImages] = await Promise.all([
    loadImage(characterHero(character.slug)),
    ...icons.map((icon, i) => {
      const svg = icon.cloneNode(true) as SVGElement;
      svg.setAttribute("stroke", TRAIT_LOOKS[stats[i].trait].color);
      // Drawn larger than 24px so that it stays sharp
      svg.setAttribute("width", "96");
      svg.setAttribute("height", "96");
      return loadImage(`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`);
    }),
    loadFont(`700 40px ${display}`),
    loadFont(`700 40px ${body}`),
  ]).then((all) => all.slice(0, icons.length + 1) as HTMLImageElement[]);

  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No canvas");

  drawBackground(ctx, hero);

  // Frame
  const [W, H] = [u(100), u(140)];
  ctx.translate((WIDTH - W) / 2, (HEIGHT - H) / 2);
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.6)";
  ctx.shadowBlur = 50;
  ctx.shadowOffsetY = 16;
  box(ctx, 0, 0, W, H, u(5));
  ctx.fillStyle = INK;
  ctx.fill();
  ctx.restore();
  const metal = cssGradient(ctx, 125, 0, 0, W, H);
  for (const [at, color] of [[0, hero], [0.14, "#fff"], [0.26, hero], [0.44, hero], [0.56, "#fff"], [0.66, hero], [0.84, hero], [0.94, "#fff"], [1, hero]] as const) {
    metal.addColorStop(at, color);
  }
  borderedBox(ctx, 0, 0, W, H, u(5), u(0.8), metal);
  borderedBox(ctx, u(3.4), u(3.4), u(93.2), H - u(6.8), u(3), u(0.8), darken(hero));

  // Everything below sits inside this box
  const [left, top, width, height] = [u(4.2), u(4.2), u(91.6), H - u(8.4)];
  ctx.save();
  box(ctx, left, top, width, height, u(2.2));
  ctx.clip();
  drawArt(ctx, art, character.focus ?? "50% 6%", left, top, width, height * 0.76, hero);
  ctx.restore();

  // Text, from the bottom of the card up
  const [textLeft, textRight] = [left + u(4), left + width - u(4)];
  const textWidth = textRight - textLeft;
  let y = top + height - u(3);

  setFont(ctx, 400, u(2.9), body);
  y -= u(2.9) * 1.5;
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  const smallLine = baseline(ctx, y, u(2.9) * 1.5);
  ctx.fillText("marveltimeline.space/quiz", textLeft, smallLine);
  ctx.textAlign = "right";
  ctx.fillText(`${number} of ${total}`, textRight, smallLine);
  ctx.textAlign = "left";

  const statText = u(4.4) * 1.2;
  const statHeight = statText + u(1 + 1.7);
  y -= u(3) + statHeight * 2 + u(2.6);
  const column = (textWidth - u(5)) / 2;
  stats.forEach(({ trait, level }, i) => {
    const { label, color } = TRAIT_LOOKS[trait];
    const x = textLeft + (i % 2) * (column + u(5));
    const rowTop = y + Math.floor(i / 2) * (statHeight + u(2.6));
    ctx.drawImage(iconImages[i], x, rowTop + (statText - u(4.4)) / 2, u(4.4), u(4.4));
    setFont(ctx, 700, u(3.6), body);
    ctx.fillStyle = "#fff";
    ctx.fillText(label, x + u(5.8), baseline(ctx, rowTop, statText));
    setFont(ctx, 700, u(4.4), body);
    ctx.fillStyle = color;
    ctx.textAlign = "right";
    ctx.fillText(String(level), x + column, baseline(ctx, rowTop, statText));
    ctx.textAlign = "left";
    const pip = (column - u(0.6) * 9) / 10;
    for (let n = 0; n < 10; n++) {
      ctx.fillStyle = n < level ? color : "rgba(255,255,255,0.2)";
      ctx.fillRect(x + n * (pip + u(0.6)), rowTop + statText + u(1), pip, u(1.7));
    }
  });

  setFont(ctx, 700, u(4.5), display);
  const lines = wrap(ctx, character.line, textWidth);
  y -= u(3) + lines.length * u(4.5) * 1.2;
  ctx.fillStyle = hero;
  lines.forEach((line, i) => ctx.fillText(line, textLeft, baseline(ctx, y + i * u(4.5) * 1.2, u(4.5) * 1.2)));

  const { words, size } = lettering(character.name);
  setFont(ctx, 700, u(size), display, -0.045);
  const nameLine = u(size) * 0.86;
  y -= u(2.6) + words.length * nameLine;
  ctx.lineWidth = u(2.2);
  ctx.lineJoin = "miter";
  ctx.miterLimit = 4;
  ctx.strokeStyle = INK;
  ctx.fillStyle = "#fff";
  words.forEach((word, i) => {
    const at = baseline(ctx, y + i * nameLine, nameLine);
    // The last argument narrows the text only if it would not fit
    ctx.strokeText(word, textLeft - u(0.6), at, textWidth);
    ctx.fillText(word, textLeft - u(0.6), at, textWidth);
  });

  // Labels in the top corners
  if (owner) {
    setFont(ctx, 700, u(4.4), display);
    const name = ellipsis(ctx, owner, u(62 - 6));
    const labelHeight = u(4.4 * 1.5 + 2.6);
    borderedBox(ctx, left + u(3), top + u(3), ctx.measureText(name).width + u(6), labelHeight, u(1.4), u(0.6), "#fff");
    ctx.fillStyle = INK;
    ctx.fillText(name, left + u(6), baseline(ctx, top + u(3), labelHeight));
  }

  setFont(ctx, 700, u(6.6), display, -0.03);
  const percent = `${match}%`;
  const badgeWidth = ctx.measureText(percent).width + u(5.6);
  const badgeHeight = u(0.6 * 2 + 1.2 + 1 + 6.6 * 0.9 + 0.6 + 3.1 * 0.9);
  const badgeLeft = left + width - u(3) - badgeWidth;
  const badgeTop = top + u(3);
  borderedBox(ctx, badgeLeft, badgeTop, badgeWidth, badgeHeight, u(1.4), u(0.6), hero);
  ctx.fillStyle = INK;
  ctx.textAlign = "center";
  ctx.fillText(percent, badgeLeft + badgeWidth / 2, baseline(ctx, badgeTop + u(1.8), u(6.6) * 0.9));
  setFont(ctx, 700, u(3.1), display);
  ctx.fillText("match", badgeLeft + badgeWidth / 2, baseline(ctx, badgeTop + u(1.8 + 6.6 * 0.9 + 0.6), u(3.1) * 0.9));

  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("No picture"))), type, 0.93)
  );
}
