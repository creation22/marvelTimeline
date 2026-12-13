"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, Coffee, Copy, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { copyText } from "@/lib/clipboard";
import { SITE_NAME, SITE_TAGLINE, SITE_URL, SURPLUS_URL } from "@/lib/site";

/** Loaded on first open (or on hover/focus of a Support button) — keeps qrcode.react out of the initial bundle */
const loadSupportPopup = () => import("./SupportPopup");
const SupportPopup = dynamic(() => loadSupportPopup().then((m) => m.SupportPopup), {
  ssr: false,
});

const SHARE_TITLE = SITE_NAME;
const SHARE_TEXT = SITE_TAGLINE;

const links = [
  { href: "/", label: "Timeline" },
  { href: "/characters", label: "Characters" },
];

/** Everything else lives in the More menu, so the bar still fits a phone. */
const moreLinks = [
  { href: "/doomsday", label: "Before Doomsday" },
  { href: "/guides", label: "Watch guides" },
  { href: "/planner", label: "Binge planner" },
  { href: "/infinity-stones", label: "Infinity Stones" },
  { href: "/events", label: "Major events" },
  { href: "/quiz", label: "Which Avenger are you?" },
  { href: "/comics", label: "Comics" },
];

function getShareUrl() {
  if (typeof window === "undefined") return SITE_URL;
  const path = window.location.pathname === "/" ? "" : window.location.pathname;
  const host = window.location.hostname;
  // Always advertise the custom domain (even from *.vercel.app / local)
  if (host === "localhost" || host === "127.0.0.1" || host.endsWith(".vercel.app")) {
    return SITE_URL + path;
  }
  return window.location.origin + path;
}

function ShareMenu() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // The menu body only renders after a click (never during SSR), so reading
  // window/navigator at render time here is safe and needs no extra state.
  const shareUrl = open ? getShareUrl() : SITE_URL;
  const canNativeShare =
    open && typeof navigator !== "undefined" && typeof navigator.share === "function";

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(t);
  }, [copied]);

  const copyLink = useCallback(async () => {
    if (await copyText(getShareUrl())) setCopied(true);
  }, []);

  const nativeShare = useCallback(async () => {
    const url = getShareUrl();
    try {
      await navigator.share({ title: SHARE_TITLE, text: SHARE_TEXT, url });
      setOpen(false);
    } catch (err) {
      if ((err as Error)?.name === "AbortError") return;
    }
  }, []);

  const encoded = encodeURIComponent(shareUrl);
  const textEncoded = encodeURIComponent(`${SHARE_TEXT} ${shareUrl}`);

  const social = [
    { label: "WhatsApp", href: `https://wa.me/?text=${textEncoded}`, bg: "#25D366" },
    {
      label: "X / Twitter",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(SHARE_TEXT)}&url=${encoded}`,
      bg: "#1a1a1a",
      fg: "#fff",
    },
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encoded}`,
      bg: "#1877F2",
      fg: "#fff",
    },
    {
      label: "Telegram",
      href: `https://t.me/share/url?url=${encoded}&text=${encodeURIComponent(SHARE_TEXT)}`,
      bg: "#229ED9",
      fg: "#fff",
    },
    {
      label: "Reddit",
      href: `https://www.reddit.com/submit?url=${encoded}&title=${encodeURIComponent(SHARE_TITLE)}`,
      bg: "#FF4500",
      fg: "#fff",
    },
  ];

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        title="Share this site"
        aria-label="Share Marvel Timeline"
        className="inline-flex items-center gap-1 border-2 border-[var(--pt-ink)] bg-[var(--pt-blue)] px-1.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white shadow-[2px_2px_0_var(--pt-ink)] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_var(--pt-ink)] sm:gap-1.5 sm:px-2.5 sm:py-1.5 sm:text-[11px] sm:shadow-[3px_3px_0_var(--pt-ink)]"
      >
        <Share2 className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={2.5} aria-hidden />
        <span className="hidden sm:inline">Share</span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-[calc(100%+6px)] z-50 w-[11.5rem] border-2 border-[var(--pt-ink)] bg-white p-1.5 shadow-[4px_4px_0_var(--pt-ink)] sm:w-52"
        >
          <button
            type="button"
            role="menuitem"
            onClick={copyLink}
            className="flex w-full items-center gap-2 border-2 border-[var(--pt-ink)] bg-[var(--pt-lime)] px-2.5 py-2 text-left text-[10px] font-bold uppercase tracking-wider text-[var(--pt-ink)] transition-colors hover:bg-white sm:text-[11px]"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} aria-hidden />
            ) : (
              <Copy className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} aria-hidden />
            )}
            {copied ? "Link copied!" : "Copy link"}
          </button>

          {canNativeShare && (
            <button
              type="button"
              role="menuitem"
              onClick={nativeShare}
              className="mt-1 flex w-full items-center gap-2 border-2 border-[var(--pt-ink)] bg-white px-2.5 py-1.5 text-left text-[10px] font-bold uppercase tracking-wider text-[var(--pt-ink)] hover:bg-[var(--pt-bg)] sm:text-[11px]"
            >
              <Share2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} aria-hidden />
              More apps…
            </button>
          )}

          <div className="mt-1.5 space-y-1">
            {social.map((item) => (
              <a
                key={item.label}
                role="menuitem"
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex w-full items-center border-2 border-[var(--pt-ink)] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider transition-opacity hover:opacity-90 sm:text-[11px]"
                style={{ background: item.bg, color: item.fg ?? "#1a1a1a" }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Sponsor badge. Wide screens: beside the site name, with the tagline.
 * Narrower screens: a thin line under the nav row, so the name and buttons keep their room.
 */
function MoreMenu({ pathname }: { pathname: string }) {
  // Remember which page the menu was opened on, so following a link closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const rootRef = useRef<HTMLDivElement>(null);
  const active = moreLinks.some((l) => pathname.startsWith(l.href));

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpenOn(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenOn(null);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpenOn(open ? null : pathname)}
        aria-expanded={open}
        className={cn(
          "border-2 border-[var(--pt-ink)] px-1.5 py-1 text-[9px] font-semibold uppercase tracking-wider sm:px-3 sm:py-1.5 sm:text-[11px]",
          active ? "bg-[var(--pt-ink)] text-white" : "bg-white hover:bg-[var(--pt-lime)]"
        )}
      >
        More
      </button>
      {open && (
        <ul className="absolute right-0 top-full z-50 mt-2 w-56 border-2 border-[var(--pt-ink)] bg-white shadow-[4px_4px_0_var(--pt-ink)]">
          {moreLinks.map((l) => (
            <li key={l.href} className="border-b border-[var(--pt-ink)]/15 last:border-b-0">
              <Link
                href={l.href}
                onClick={() => setOpenOn(null)}
                className="block px-3 py-2.5 text-[13px] font-semibold hover:bg-[var(--pt-lime)]"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function PoweredBySurplus({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <a
        href={SURPLUS_URL}
        target="_blank"
        rel="noopener sponsored"
        className="group flex items-center justify-center gap-1.5 border-t border-[var(--pt-ink)]/10 px-3 py-1 text-[10px] lg:hidden"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- 2 KB local mark; next/image adds nothing here */}
        <img src="/images/surplus-mark.webp" alt="" width={16} height={16} className="h-4 w-4 shrink-0" />
        <span className="whitespace-nowrap font-semibold uppercase tracking-wider text-[var(--pt-ink)]/60">
          Powered by <span className="font-bold text-[var(--pt-ink)]">Surplus</span>
        </span>
        <span aria-hidden className="text-[var(--pt-ink)]/30">
          ·
        </span>
        <span className="truncate font-semibold text-[#8a6d1f] group-hover:underline">
          Cut your inference cost in half
        </span>
      </a>
    );
  }
  return (
    <a
      href={SURPLUS_URL}
      target="_blank"
      rel="noopener sponsored"
      className="group hidden shrink-0 items-center gap-2 border-l-2 border-[var(--pt-ink)]/15 pl-3 lg:flex"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- 2 KB local mark; next/image adds nothing here */}
      <img
        src="/images/surplus-mark.webp"
        alt=""
        width={32}
        height={32}
        className="h-8 w-8 shrink-0 transition-transform group-hover:-rotate-6"
      />
      <span className="flex flex-col leading-tight">
        <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-wider text-[var(--pt-ink)]/60">
          Powered by <span className="font-bold text-[var(--pt-ink)]">Surplus</span>
        </span>
        <span className="whitespace-nowrap text-[11px] font-semibold text-[#8a6d1f] group-hover:underline">
          Cut your inference cost in half
        </span>
      </span>
    </a>
  );
}

export function PremiumNav() {
  const pathname = usePathname();
  const [supportOpen, setSupportOpen] = useState(false);
  const openSupport = useCallback(() => setSupportOpen(true), []);
  const closeSupport = useCallback(() => setSupportOpen(false), []);
  const prefetchSupport = useCallback(() => {
    void loadSupportPopup();
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 border-b-2 border-[var(--pt-ink)] bg-[var(--pt-bg)]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-4 sm:py-3 md:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/"
              className="min-w-0 truncate font-display text-sm font-bold tracking-tight sm:text-base md:text-lg"
              aria-label="Marvel Timeline — home"
            >
              MARVEL <span className="text-[var(--pt-red)]">TIMELINE</span>
            </Link>
            <PoweredBySurplus />
          </div>

          <div className="flex shrink-0 items-center gap-0.5 sm:gap-1.5">
            <nav className="flex items-center gap-0.5 sm:gap-1">
              {links.map((link) => {
                const active =
                  pathname === link.href ||
                  (link.href === "/" && (pathname === "/" || pathname === "/timeline"));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "border-2 border-[var(--pt-ink)] px-1.5 py-1 text-[9px] font-semibold uppercase tracking-wider transition-all sm:px-3 sm:py-1.5 sm:text-[11px]",
                      active
                        ? "bg-[var(--pt-ink)] text-white shadow-[2px_2px_0_var(--pt-lime)] sm:shadow-[3px_3px_0_var(--pt-lime)]"
                        : "bg-white hover:bg-[var(--pt-lime)] hover:shadow-[3px_3px_0_var(--pt-ink)]"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <MoreMenu pathname={pathname} />
            </nav>

            <ShareMenu />

            <button
              type="button"
              onClick={openSupport}
              onPointerEnter={prefetchSupport}
              onFocus={prefetchSupport}
              title="Support this website"
              aria-label="Open support options"
              className="inline-flex items-center gap-1 border-2 border-[var(--pt-ink)] bg-[#ffdd00] px-1.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[var(--pt-ink)] shadow-[2px_2px_0_var(--pt-ink)] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_var(--pt-ink)] sm:gap-1.5 sm:px-2.5 sm:py-1.5 sm:text-[11px] sm:shadow-[3px_3px_0_var(--pt-ink)]"
            >
              <Coffee className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={2.5} aria-hidden />
              <span className="hidden sm:inline">Support</span>
            </button>
          </div>
        </div>
        <PoweredBySurplus compact />
      </header>

      {/* Floating support — always visible while scrolling */}
      <button
        type="button"
        onClick={openSupport}
        onPointerEnter={prefetchSupport}
        onFocus={prefetchSupport}
        className="fixed bottom-3 right-3 z-40 flex items-center gap-2 border-2 border-[var(--pt-ink)] bg-[#ffdd00] px-3 py-2 font-display text-[11px] font-bold uppercase tracking-wide text-[var(--pt-ink)] shadow-[3px_3px_0_var(--pt-ink)] transition-transform hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_var(--pt-ink)] sm:bottom-5 sm:right-5 sm:px-3.5 sm:py-2.5 sm:text-xs md:right-28"
        aria-label="Open support options"
      >
        <Coffee className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
        <span className="hidden sm:inline">Support this site</span>
        <span className="sm:hidden">Support</span>
      </button>

      {supportOpen && <SupportPopup open onClose={closeSupport} />}
    </>
  );
}
