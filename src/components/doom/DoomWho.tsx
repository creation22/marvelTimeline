import Image from "next/image";
import Link from "next/link";
import { ACTOR, APPEARANCES, NOT_A_VARIANT, RUSSO_FACTS, type Appearance } from "@/data/doom/who";
import { DoomSection, SourceLink } from "./DoomSection";

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function DoomWho() {
  return (
    <DoomSection
      id="who"
      title="Who is Doctor Doom?"
      lead="Only what the filmmakers have said, or what has already been on screen. No theories in this part."
    >
      <NotAVariant />

      <div className="grid border-x-2 border-b-2 border-[var(--doom-line)] bg-[var(--doom-panel)] md:grid-cols-2">
        <div className="p-5 sm:p-8 md:border-r-2 md:border-[var(--doom-line)]">
          <h3 className="text-sm text-[var(--doom-muted)]">Played by</h3>
          <p className="mt-2 font-display text-[clamp(2.25rem,6vw,4rem)] font-bold leading-[0.95] tracking-[-0.03em]">
            {ACTOR.name}
          </p>
          <p className="mt-5 max-w-md text-sm leading-relaxed sm:text-base sm:leading-relaxed">{ACTOR.text}</p>
          <SourceLink href={ACTOR.source.href}>{ACTOR.source.label}</SourceLink>
        </div>

        <div className="divide-y-2 divide-[var(--doom-line)] border-t-2 border-[var(--doom-line)] md:border-t-0">
          {RUSSO_FACTS.map((fact) => (
            <div key={fact.heading} className="p-5 sm:p-8">
              <h3 className="text-sm text-[var(--doom-muted)]">{fact.heading}</h3>
              <blockquote className="mt-2 font-display text-xl font-bold leading-snug sm:text-2xl">
                “{fact.quote}”
              </blockquote>
              <p className="mt-3 text-xs leading-relaxed text-[var(--doom-muted)]">{fact.by}</p>
              <SourceLink href={fact.source.href}>{fact.source.label}</SourceLink>
            </div>
          ))}
        </div>
      </div>

      <h3 className="mt-14 font-display text-2xl font-bold tracking-[-0.02em] sm:mt-20 sm:text-3xl">Where he has appeared so far</h3>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--doom-muted)]">
        In release order. Each scene spoils its own film or show, so it stays closed until you open it.
      </p>
      <ol className="mt-6 border-t-2 border-[var(--doom-line)]">
        {APPEARANCES.map((appearance) => (
          <AppearanceRow key={appearance.title} appearance={appearance} />
        ))}
      </ol>
    </DoomSection>
  );
}

function NotAVariant() {
  return (
    <figure className="relative border-2 border-[var(--doom-line)] bg-black md:aspect-[16/9]">
      <div className="relative aspect-[10/9] md:absolute md:inset-0 md:aspect-auto">
        <Image
          src="/images/doom/doom-mask.webp"
          alt="Close view of Doctor Doom's riveted steel mask, with one green eye looking out from under a green hood"
          fill
          sizes="(min-width: 1152px) 1104px, 100vw"
          className="object-cover object-[0%_22%]"
        />
      </div>
      <div className="relative p-5 sm:p-8 md:absolute md:bottom-0 md:right-0 md:w-[46%] md:bg-black/75">
        <p className="text-sm text-[var(--doom-ink)]">{NOT_A_VARIANT.question}</p>
        <blockquote className="mt-3 font-display text-[clamp(1.7rem,3.2vw,2.6rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[var(--doom-green)]">
          “{NOT_A_VARIANT.quote[0]}{" "}
          <span className="block">{NOT_A_VARIANT.quote[1]}”</span>
        </blockquote>
        <figcaption className="mt-4 text-xs leading-relaxed text-[var(--doom-muted)]">
          {NOT_A_VARIANT.by}
          <br />
          <SourceLink href={NOT_A_VARIANT.source.href}>{NOT_A_VARIANT.source.label}</SourceLink>
        </figcaption>
      </div>
    </figure>
  );
}

function AppearanceRow({ appearance }: { appearance: Appearance }) {
  const { title, slug, date, where, spoiler, sources } = appearance;
  return (
    <li className="grid gap-x-8 border-b-2 border-[var(--doom-line)] py-5 md:grid-cols-[10rem_1fr_1.2fr] md:py-6">
      <time dateTime={date} className="text-sm text-[var(--doom-green)] md:pt-2">
        {dateFormat.format(new Date(date))}
      </time>
      <div>
        <h4 className="font-display text-xl font-bold leading-tight">
          {slug ? (
            <Link
              href={`/movies/${slug}`}
              className="inline-block py-1.5 underline decoration-[var(--doom-line)] decoration-2 underline-offset-4 hover:decoration-[var(--doom-green)]"
            >
              {title}
            </Link>
          ) : (
            <span className="inline-block py-1.5">{title}</span>
          )}
        </h4>
        <p className="text-xs leading-relaxed text-[var(--doom-muted)]">{where}</p>
      </div>
      <details className="mt-3 md:mt-0">
        <summary className="inline-flex min-h-10 cursor-pointer list-none items-center border-2 border-[var(--doom-line)] px-3 text-xs font-bold hover:border-[var(--doom-green)] [&::-webkit-details-marker]:hidden [[open]>&]:border-[var(--doom-green)]">
          <span className="[[open]_&]:hidden">Show the spoiler</span>
          <span className="hidden [[open]_&]:inline">Hide the spoiler</span>
          <span className="sr-only"> for {title}</span>
        </summary>
        <p className="mt-3 text-sm leading-relaxed">{spoiler}</p>
        <div className="mt-1 flex flex-wrap gap-x-4">
          {sources.map((source) => (
            <SourceLink key={source.href} href={source.href}>
              {source.label}
            </SourceLink>
          ))}
        </div>
      </details>
    </li>
  );
}
