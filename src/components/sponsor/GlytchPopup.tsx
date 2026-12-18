"use client";

/**
 * Full-screen launch popup for GLYTCH Energy. Loaded on demand by SponsorPopupGate.
 * The timeline of the animation is at the top of the CSS module.
 */
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { Barlow_Condensed } from "next/font/google";
import { X } from "lucide-react";
import { RAFFLE } from "@/data/raffle";
import { GLYTCH } from "@/data/sponsors";
import { useRaffleShare } from "@/lib/raffle-share";
import { cn } from "@/lib/utils";
import { BOX_TEXTURES } from "./glytch-box";
import s from "./GlytchPopup.module.css";

/** Close to the lettering GLYTCH uses on its own site */
const display = Barlow_Condensed({ subsets: ["latin"], weight: "900", style: "italic", preload: false });

const TITLE = ["Win", "this", "box"];

const CLOSE_MS = 300;
/** When the lid comes off, counted from the start of the box's animation. Matches the CSS. */
const POP_MS = 1200;

/** The bolt from GLYTCH's logo file, with the traced outline simplified */
const BOLT =
  "M1310 3L1280 0L1257 5L1232 17L1197 43L1139 108L1080 201L1030 313L951 541L908 694L869 873L870 906L878 930L892 949L917 965L978 976L1204 980L1220 988L1221 997L977 1053L60 1227L29 1243L10 1264L2 1284L1 1320L19 1358L46 1378L105 1390L323 1386L327 1381L506 1379L508 1375L690 1374L693 1367L903 1363L922 1368L933 1378L926 1385L712 1478L686 1500L675 1520L307 2879L101 3617L40 3857L37 3876L43 3881L51 3880L59 3865L149 3602L204 3456L225 3381L717 1908L810 1614L1330 1400L1381 1369L1397 1352L1406 1331L1409 1299L1403 1272L1382 1245L1359 1241L1346 1230L1079 1228L1033 1226L971 1216L1034 1199L1316 1143L2097 998L2124 984L2141 962L2155 933L2154 881L2143 859L2110 838L2085 829L1197 821L1152 820L1076 809L1167 657L1221 552L1280 409L1301 343L1329 221L1342 109L1339 28L1334 19L1317 7Z";

/** Colors of the five characters on the box. x, y and z are shares of the box's width. */
const CARDS = [
  { c: "#c99bf2", x: -1.02, y: -1.5, z: -0.12, r: "-30deg" },
  { c: "#ff8f5e", x: -0.56, y: -1.86, z: -0.06, r: "-15deg" },
  { c: "#3d8bff", x: 0, y: -2.0, z: 0, r: "0deg" },
  { c: "#ff4154", x: 0.52, y: -1.84, z: 0.06, r: "15deg" },
  { c: "#ffd02e", x: 0.94, y: -1.46, z: 0.12, r: "30deg" },
];

const RAYS = Array.from({ length: 14 }, (_, i) => {
  const point = (turn: number, radius: number) => {
    const a = turn * 2 * Math.PI;
    return `${(50 + radius * Math.cos(a)).toFixed(2)} ${(50 + radius * Math.sin(a)).toFixed(2)}`;
  };
  const end = i % 2 ? 42 : 50;
  return `M${point((i - 0.1) / 14, 11)}L${point((i - 0.22) / 14, end)}L${point((i + 0.22) / 14, end)}L${point((i + 0.1) / 14, 11)}Z`;
}).join("");

function Bolt({ className, shadow }: { className?: string; shadow?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 2157 3882" className={className}>
      {shadow && <path d={BOLT} transform="translate(60 26)" fill="#0a0a0e" />}
      <path d={BOLT} fill={shadow ? "#2ed897" : "#0a0a0e"} />
    </svg>
  );
}

/** Torn black and white paper thrown out of the box */
function throwShards(canvas: HTMLCanvasElement, x: number, y: number, size: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const ratio = Math.min(devicePixelRatio, 2);
  canvas.width = innerWidth * ratio;
  canvas.height = innerHeight * ratio;
  ctx.scale(ratio, ratio);
  const colors = ["#0a0a0e", "#fff", "#0a0a0e", "#fff", ...CARDS.map(({ c }) => c)];
  const shards = Array.from({ length: 80 }, (_, i) => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.6;
    const speed = size * (3.5 + Math.random() * 7);
    return {
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      turn: Math.random() * 6,
      spin: (Math.random() - 0.5) * 18,
      r: size * (0.035 + Math.random() * 0.085),
      color: colors[i % colors.length],
    };
  });
  let frame = 0;
  let last = performance.now();
  const draw = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.04);
    last = now;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    let alive = false;
    for (const p of shards) {
      p.vy += size * 16 * dt;
      p.vx *= 1 - 1.4 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.turn += p.spin * dt;
      if (p.y > innerHeight + 40) continue;
      alive = true;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.turn);
      ctx.scale(1, Math.cos(p.turn * 1.7));
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(-p.r, -p.r * 0.5);
      ctx.lineTo(p.r * 1.2, -p.r * 0.2);
      ctx.lineTo(p.r * 0.1, p.r);
      ctx.fill();
      ctx.restore();
    }
    if (alive) frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(frame);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
  };
}

function Faces({ part }: { part: "lid" | "base" }) {
  const front = { backgroundImage: `url(${BOX_TEXTURES[`${part}Front`]})` };
  const side = { backgroundImage: `url(${BOX_TEXTURES[`${part}Side`]})` };
  return (
    <>
      <span className={cn(s.face, s.front)} style={front} />
      <span className={cn(s.face, s.right)} style={side} />
      <span className={cn(s.face, s.back)} style={front} />
      <span className={cn(s.face, s.left)} style={side} />
    </>
  );
}

/** The box leans after the mouse. Touch screens keep it still. */
function followPointer(el: HTMLElement) {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  let target = 0;
  let current = 0;
  let frame = 0;
  const step = () => {
    current += (target - current) * 0.1;
    el.style.transform = `rotateY(${(-30 + current).toFixed(2)}deg)`;
    frame = Math.abs(target - current) > 0.05 ? requestAnimationFrame(step) : 0;
  };
  const onMove = (e: PointerEvent) => {
    target = (e.clientX / innerWidth - 0.5) * 34;
    frame ||= requestAnimationFrame(step);
  };
  addEventListener("pointermove", onMove, { passive: true });
  return () => {
    cancelAnimationFrame(frame);
    removeEventListener("pointermove", onMove);
  };
}

export interface GlytchPopupProps {
  /** How many titles are on the timeline */
  titles: number;
  onClose: () => void;
}

export function GlytchPopup({ titles, onClose }: GlytchPopupProps) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const box = useRef<HTMLSpanElement>(null);
  const spin = useRef<HTMLSpanElement>(null);
  const [closing, setClosing] = useState(false);
  /** Goes up each time somebody taps the box, which plays its animation again */
  const [round, setRound] = useState(0);

  const { link, whatsapp, tweet } = useRaffleShare();
  const [copied, setCopied] = useState(false);
  const close = useCallback(() => setClosing(true), []);
  const copyLink = () =>
    navigator.clipboard
      ?.writeText(link)
      .then(() => setCopied(true))
      .catch(() => {
        // Not allowed here: the raffle page shows the link to copy by hand
      });

  useEffect(() => {
    if (!closing) return;
    const timer = setTimeout(onClose, CLOSE_MS);
    return () => clearTimeout(timer);
  }, [closing, onClose]);

  useEffect(() => {
    const returnTo = document.activeElement as HTMLElement | null;
    root.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab") return;
      // Keep Tab inside the dialog
      const all = [...(root.current?.querySelectorAll<HTMLElement>("a[href], button") ?? [])];
      const edge = e.shiftKey ? all[0] : all[all.length - 1];
      if ([edge, root.current].includes(document.activeElement as HTMLElement)) {
        e.preventDefault();
        (e.shiftKey ? all[all.length - 1] : all[0])?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      returnTo?.focus({ preventScroll: true });
    };
  }, [close]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop = () => {};
    const timer = setTimeout(() => {
      const at = box.current?.getBoundingClientRect();
      const width = box.current?.offsetWidth ?? 0;
      if (at && canvas.current) stop = throwShards(canvas.current, at.left + at.width / 2, at.top, width);
    }, POP_MS);
    return () => {
      clearTimeout(timer);
      stop();
    };
  }, [round]);

  useEffect(() => (spin.current ? followPointer(spin.current) : undefined), [round]);

  return (
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-labelledby="glytch-title"
      data-sponsor-popup
      tabIndex={-1}
      className={cn(s.root, closing && s.closing)}
    >
      <Bolt shadow className={s.strike} />
      <div className={s.rip} />
      <div className={s.rip} />
      <div className={s.rip} />

      <div className={s.content}>
        <button
          type="button"
          className={s.stage}
          onClick={() => setRound((n) => n + 1)}
          aria-label="Open the box again"
        >
          <span key={round} className={s.shake}>
            <span className={s.burst}>
              <svg aria-hidden viewBox="0 0 100 100">
                <path d={RAYS} fill="#fff" />
              </svg>
            </span>
            <span className={s.world}>
              <span className={s.shadow} />
              <span className={s.drop}>
                <span ref={spin} className={s.spin}>
                  <span className={cn(s.face, s.innerBack)} />
                  <span className={cn(s.face, s.innerLeft)} />
                  <span ref={box} className={s.light} />
                  <Faces part="base" />
                  <span className={s.lid}>
                    <Faces part="lid" />
                    <span className={s.lidTop} />
                  </span>
                </span>
                {CARDS.map(({ c, x, y, z, r }, i) => (
                  <span
                    key={c}
                    className={s.card}
                    style={{ "--c": c, "--x": x, "--y": y, "--z": z, "--r": r, "--i": i } as CSSProperties}
                  >
                    <span className={s.cardFace}>
                      <Bolt />
                    </span>
                  </span>
                ))}
              </span>
            </span>
          </span>
        </button>

        <div className={s.copy}>
          <h2 id="glytch-title" className={cn(display.className, s.title)}>
            {TITLE.map((word, i) => (
              <span key={word}>
                {word}
                {i < TITLE.length - 1 && "\u00a0"}
              </span>
            ))}
          </h2>
          <div className={s.rest}>
            <p className="mt-4 max-w-md font-display text-xl font-bold leading-tight sm:text-2xl">{GLYTCH.tagline}</p>
            <p className="mt-2 max-w-md font-display text-base leading-snug sm:text-lg">
              <span className="max-sm:hidden">{titles} Marvel titles take some energy, so </span>GLYTCH is sending{" "}
              {RAFFLE.winners} US fans a free box, shipping included.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 font-display text-base max-sm:gap-2 max-sm:text-[15px]">
              <Link href="/raffle" onClick={onClose} className={cn(s.button, s.primary)}>
                Enter the raffle
              </Link>
              <a href={GLYTCH.url} target="_blank" rel="noopener sponsored" className={s.button}>
                Visit GLYTCH
              </a>
            </div>
            <div className={s.share}>
              <p className="text-balance font-display text-lg font-bold leading-tight sm:text-xl">
                Share with friends and family to increase your chances
              </p>
              <p className="mt-1 font-display text-[14px] leading-snug sm:text-[15px]">
                Each friend who enters with your link is 1 extra chance. A tweet tagging @{RAFFLE.x} or a story tagging
                @{RAFFLE.instagram} is {RAFFLE.perPost}.{" "}
                <b>
                  Best of all: post about this site on any other app and email it to us for {RAFFLE.otherApp} extra
                  chances.
                </b>
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 font-display text-[14px] leading-none sm:text-[15px]">
                <a href={whatsapp} target="_blank" rel="noopener" className={cn(s.button, s.shareButton, s.whatsapp)}>
                  WhatsApp
                </a>
                <a href={tweet} target="_blank" rel="noopener" className={cn(s.button, s.shareButton, s.primary)}>
                  Tweet
                </a>
                <Link href="/raffle#share" onClick={onClose} className={cn(s.button, s.shareButton, s.plain)}>
                  Instagram
                </Link>
                <button type="button" onClick={copyLink} className={cn(s.button, s.shareButton, s.plain)}>
                  <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
                </button>
              </div>
            </div>
            <p className="mt-3 max-w-md text-[12px] leading-relaxed max-sm:text-[11px]">
              Free to enter, no purchase needed. Open to US shipping addresses only (18+). Closes December 24. Sponsored
              by GLYTCH Energy. 120 mg caffeine per serving.
            </p>
          </div>
        </div>
      </div>

      <canvas ref={canvas} aria-hidden className={s.shards} />

      <button type="button" onClick={close} aria-label="Close" className={s.close}>
        <X className="h-5 w-5" strokeWidth={2.5} />
      </button>
    </div>
  );
}
