"use client";

import { useState, type FormEvent } from "react";
import { copyText } from "@/lib/clipboard";
import type { StoredTheory } from "@/lib/theory-form";
import { cn } from "@/lib/utils";

const BUTTON = "min-h-11 border-2 border-[var(--pt-ink)] px-4 text-[13px] font-bold disabled:opacity-60";

const slugify = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60) || "reader-theory";

/** Readers start a new paragraph with one Enter as often as with two, so every line is one. */
const paragraphs = (text: string) =>
  text
    .split(/\r?\n/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter(Boolean);

const lines = (text: string) =>
  text
    .split(/\r?\n/)
    .map((l) => l.replace(/^[-*•]\s*/, "").trim())
    .filter(Boolean);

/** The theory as an entry for READER_THEORIES in src/data/fan-theories.ts. */
function siteEntry(theory: StoredTheory, titles: Record<string, string>): string {
  const q = JSON.stringify;
  const why = lines(theory.why);
  const about = titles[theory.about];
  return [
    "  {",
    `    slug: ${q(slugify(theory.title))},`,
    `    title: ${q(theory.title)},`,
    `    by: ${q(theory.name || "a reader")},`,
    `    titles: [${q(theory.about || "PICK-A-TITLE-SLUG")}],`,
    `    text: [${paragraphs(theory.theory).map((p) => q(p)).join(", ")}],`,
    ...(why.length ? [`    why: [${why.map((w) => q(w)).join(", ")}],`] : []),
    ...(about ? [`    // spoils: ${q(about)}, // uncomment if it gives away a title newer than the page's spoiler line`] : []),
    "  },",
  ].join("\n");
}

function toCsv(theories: StoredTheory[]): string {
  const cell = (value: string) => `"${value.replace(/"/g, '""')}"`;
  const head = ["sent", "title", "about", "name", "email", "theory", "why"];
  const rows = theories.map((t) =>
    [new Date(t.at).toISOString(), t.title, t.about, t.name, t.email, t.theory, t.why].map(cell).join(",")
  );
  return [head.join(","), ...rows].join("\r\n");
}

function download(theories: StoredTheory[]) {
  // The BOM makes Excel read the file as UTF-8
  const blob = new Blob(["\uFEFF", toCsv(theories)], { type: "text/csv;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `fan-theories-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
}

/** The owner's list of theories readers sent in. The password is kept only while this page is open. */
export function TheoryInbox({ titles }: { titles: Record<string, string> }) {
  const [password, setPassword] = useState("");
  const [theories, setTheories] = useState<StoredTheory[] | null>(null);
  const [asking, setAsking] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);

  async function send(method: "GET" | "DELETE", id?: string) {
    setBusy(true);
    setProblem("");
    try {
      const res = await fetch("/api/theories/inbox", {
        method,
        // Encoded, because headers can't hold every character a password can
        headers: { Authorization: `Bearer ${encodeURIComponent(password)}`, "Content-Type": "application/json" },
        body: id ? JSON.stringify({ id }) : undefined,
      });
      const data = await res.json();
      if (res.ok) setTheories(data.theories);
      else setProblem(data.error ?? "Something went wrong. Try again.");
    } catch {
      setProblem("No answer from the site. Try again.");
    }
    setAsking(null);
    setBusy(false);
  }

  async function copy(theory: StoredTheory) {
    const done = await copyText(siteEntry(theory, titles));
    setCopied(done ? theory.id : null);
    if (!done) setProblem("Copying didn't work in this browser.");
  }

  const alert = problem && (
    <p role="alert" className="mt-3 text-[13px] font-semibold text-[var(--pt-red)]">
      {problem}
    </p>
  );

  if (!theories) {
    return (
      <form
        className="max-w-sm"
        onSubmit={(e: FormEvent) => {
          e.preventDefault();
          send("GET");
        }}
      >
        <label htmlFor="inbox-password" className="mb-1.5 block text-[13px] font-bold">
          Password
        </label>
        <input
          id="inbox-password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="min-h-11 w-full border-2 border-[var(--pt-ink)] bg-white px-3 text-base"
        />
        <button type="submit" disabled={busy} className={cn(BUTTON, "mt-3 bg-[var(--pt-amber)]")}>
          {busy ? "Checking..." : "Show theories"}
        </button>
        {alert}
      </form>
    );
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <p className="text-[14px] font-bold">
          {theories.length === 1 ? "1 theory" : `${theories.length} theories`}, newest first
        </p>
        <button type="button" disabled={busy} onClick={() => send("GET")} className={cn(BUTTON, "bg-white")}>
          Refresh
        </button>
        {theories.length > 0 && (
          <button type="button" onClick={() => download(theories)} className={cn(BUTTON, "bg-[var(--pt-lime)]")}>
            Download all (CSV)
          </button>
        )}
      </div>
      {theories.length === 0 && <p className="text-[14px]">Nobody has sent a theory yet.</p>}
      <ul className="space-y-4">
        {theories.map((theory) => (
          <li key={theory.id} className="pt-hard p-4 text-[13px] leading-relaxed [overflow-wrap:anywhere] sm:text-sm">
            <h2 className="font-display text-lg font-bold leading-tight">{theory.title}</h2>
            <p className="text-[var(--pt-muted)]">
              {theory.name || "No name given"}
              {theory.email && ` (${theory.email})`}, {new Date(theory.at).toLocaleString()}
              {theory.about && `. About ${titles[theory.about] ?? theory.about}`}
            </p>
            <div className="mt-3 space-y-2 whitespace-pre-line">{theory.theory}</div>
            {theory.why && (
              <div className="mt-3">
                <h3 className="font-bold">Why</h3>
                <div className="whitespace-pre-line">{theory.why}</div>
              </div>
            )}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button type="button" onClick={() => copy(theory)} className={cn(BUTTON, "bg-[var(--pt-lime)]")}>
                {copied === theory.id ? "Copied" : "Copy for the site"}
              </button>
              {asking === theory.id ? (
                <>
                  <p className="text-[13px] font-bold">Delete it for good?</p>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => send("DELETE", theory.id)}
                    className={cn(BUTTON, "bg-[var(--pt-red)] text-white")}
                  >
                    Yes, delete
                  </button>
                  <button type="button" disabled={busy} onClick={() => setAsking(null)} className={cn(BUTTON, "bg-white")}>
                    Keep it
                  </button>
                </>
              ) : (
                <button type="button" disabled={busy} onClick={() => setAsking(theory.id)} className={cn(BUTTON, "bg-white")}>
                  Delete
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
      {alert}
    </>
  );
}
