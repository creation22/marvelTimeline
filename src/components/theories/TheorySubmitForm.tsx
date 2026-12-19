"use client";

import { useState, type FormEvent } from "react";
import { MIN_THEORY_LENGTH, THEORY_LIMITS, type TheoryFields } from "@/lib/theory-form";
import { cn } from "@/lib/utils";

const EMPTY: TheoryFields = { name: "", title: "", about: "", theory: "", why: "", email: "" };

const LABEL = "mb-1.5 block text-[13px] font-bold sm:text-sm";
const HINT = "font-normal text-white/75";
const INPUT =
  "w-full border-2 border-[var(--pt-ink)] bg-white px-3 text-base text-[var(--pt-ink)] placeholder:text-[var(--pt-faint)]";

/**
 * The "Send your theory" form. It goes to our inbox at /fan-theories/inbox and nothing is
 * published until we add it by hand. `fallback` is a mailto link for when saving is off.
 */
export function TheorySubmitForm({ titles, fallback }: { titles: { slug: string; title: string }[]; fallback: string }) {
  const [fields, setFields] = useState(EMPTY);
  const [trap, setTrap] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [problem, setProblem] = useState("");
  const [offerEmail, setOfferEmail] = useState(false);

  const set = (key: keyof TheoryFields) => (e: { target: { value: string } }) =>
    setFields((now) => ({ ...now, [key]: e.target.value }));

  async function send(e: FormEvent) {
    e.preventDefault();
    setState("sending");
    setProblem("");
    try {
      const res = await fetch("/api/theories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, website: trap }),
      });
      if (res.ok) {
        setFields(EMPTY);
        setState("sent");
        return;
      }
      const data = await res.json().catch(() => ({}));
      setProblem(data.error ?? "Something went wrong. Try again.");
      setOfferEmail(res.status === 503 || res.status >= 500);
    } catch {
      setProblem("No answer from the site. Check your connection and try again.");
    }
    setState("idle");
  }

  if (state === "sent") {
    return (
      <div role="status" className="mt-6 border-2 border-[var(--pt-lime)] p-5">
        <p className="font-display text-xl font-bold">Thanks, we got your theory!</p>
        <p className="mt-2 text-[13px] leading-relaxed sm:text-sm">
          We read every one. If we pick yours, it shows up under &quot;From readers&quot; on this page.
        </p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="mt-4 inline-flex min-h-11 items-center border-2 border-[var(--pt-lime)] px-4 text-[13px] font-bold hover:bg-[var(--pt-lime)] hover:text-[var(--pt-ink)]"
        >
          Send another
        </button>
      </div>
    );
  }

  const short = fields.theory.trim().length < MIN_THEORY_LENGTH;

  return (
    <form onSubmit={send} className="mt-6 grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor="theory-title" className={LABEL}>
          Title of your theory
        </label>
        <input
          id="theory-title"
          required
          maxLength={THEORY_LIMITS.title}
          value={fields.title}
          onChange={set("title")}
          placeholder="Wong knew all along"
          className={cn(INPUT, "min-h-11")}
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="theory-about" className={LABEL}>
          Which movie or show is it about? <span className={HINT}>(optional)</span>
        </label>
        <select id="theory-about" value={fields.about} onChange={set("about")} className={cn(INPUT, "min-h-11")}>
          <option value="">Not one in particular</option>
          {titles.map(({ slug, title }) => (
            <option key={slug} value={slug}>
              {title}
            </option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="theory-text" className={LABEL}>
          Your theory
        </label>
        <textarea
          id="theory-text"
          required
          rows={6}
          minLength={MIN_THEORY_LENGTH}
          maxLength={THEORY_LIMITS.theory}
          value={fields.theory}
          onChange={set("theory")}
          aria-describedby="theory-count"
          className={cn(INPUT, "py-2")}
        />
        <p id="theory-count" className="mt-1 text-xs text-white/75">
          {short
            ? `At least ${MIN_THEORY_LENGTH} characters.`
            : `${fields.theory.length} of ${THEORY_LIMITS.theory} characters.`}
        </p>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="theory-why" className={LABEL}>
          Why do you think so? <span className={HINT}>(optional)</span>
        </label>
        <textarea
          id="theory-why"
          rows={3}
          maxLength={THEORY_LIMITS.why}
          value={fields.why}
          onChange={set("why")}
          placeholder="Scenes, lines or comics that point to it"
          className={cn(INPUT, "py-2")}
        />
      </div>

      <div>
        <label htmlFor="theory-name" className={LABEL}>
          Name to show <span className={HINT}>(optional)</span>
        </label>
        <input
          id="theory-name"
          autoComplete="nickname"
          maxLength={THEORY_LIMITS.name}
          value={fields.name}
          onChange={set("name")}
          placeholder="Leave empty to stay anonymous"
          className={cn(INPUT, "min-h-11")}
        />
      </div>

      <div>
        <label htmlFor="theory-email" className={LABEL}>
          Email <span className={HINT}>(optional)</span>
        </label>
        <input
          id="theory-email"
          type="email"
          autoComplete="email"
          maxLength={THEORY_LIMITS.email}
          value={fields.email}
          onChange={set("email")}
          aria-describedby="theory-email-hint"
          className={cn(INPUT, "min-h-11")}
        />
        <p id="theory-email-hint" className="mt-1 text-xs text-white/75">
          Only to tell you if we publish it. Never shown on the site.
        </p>
      </div>

      {/* For bots only: people never see or fill this in */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="theory-website">Website</label>
        <input id="theory-website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
      </div>

      <div className="sm:col-span-2">
        <p className="mb-4 text-xs leading-relaxed text-white/75">
          Please write it in your own words and don&apos;t send leaks from films that aren&apos;t out yet. We may shorten
          it a little before it goes up.
        </p>
        <button
          type="submit"
          disabled={state === "sending"}
          className="inline-flex min-h-12 items-center border-2 border-[var(--pt-lime)] bg-[var(--pt-lime)] px-5 py-3 font-display text-base font-bold text-[var(--pt-ink)] hover:bg-white disabled:opacity-60"
        >
          {state === "sending" ? "Sending..." : "Send your theory"}
        </button>
        {problem && (
          <p role="alert" className="mt-3 text-[13px] font-semibold text-[var(--pt-amber)]">
            {problem}
            {offerEmail && (
              <>
                {" "}
                <a href={fallback} className="underline">
                  Email it to us instead
                </a>
                .
              </>
            )}
          </p>
        )}
      </div>
    </form>
  );
}
