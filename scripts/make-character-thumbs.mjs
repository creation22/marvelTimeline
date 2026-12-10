/**
 * Small WebP avatars for the timeline strips and the character path rail.
 *
 * The full portraits in public/images/characters/ are 100 KB to 1.3 MB each.
 * The avatars are drawn at 32-44 px, so loading the full JPEGs meant ~19 MB
 * of downloads while scrolling the timeline. These thumbs are ~3-6 KB each.
 *
 * Writes public/images/characters/thumbs/{slug}.webp, skipping thumbs that are
 * newer than their source. Runs before every build (see "prebuild"), so a new
 * or replaced portrait gets a fresh thumb automatically.
 *
 * Run by hand: node scripts/make-character-thumbs.mjs [--force]
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const srcDir = path.join(root, "public/images/characters");
const outDir = path.join(srcDir, "thumbs");
const force = process.argv.includes("--force");

/** 44 px CSS box at up to ~2.5x DPR */
const WIDTH = 112;

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.warn("[thumbs] sharp is not installed; skipping (committed thumbs are used as-is).");
  process.exit(0);
}

fs.mkdirSync(outDir, { recursive: true });

let made = 0;
let kept = 0;
for (const file of fs.readdirSync(srcDir)) {
  if (!file.endsWith(".jpg")) continue;
  const src = path.join(srcDir, file);
  const dest = path.join(outDir, file.replace(/\.jpg$/, ".webp"));
  if (!force && fs.existsSync(dest) && fs.statSync(dest).mtimeMs >= fs.statSync(src).mtimeMs) {
    kept++;
    continue;
  }
  await sharp(src)
    .resize({ width: WIDTH, withoutEnlargement: true })
    .webp({ quality: 72 })
    .toFile(dest);
  made++;
}

console.log(`[thumbs] ${made} written, ${kept} up to date`);
