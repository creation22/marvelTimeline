import Link from "next/link";
import { DOOM_COMICS, SCREEN_DOOMS, SCREEN_SOURCES, type DoomComic, type ScreenDoom } from "@/data/doom/legacy";
import { DoomSection, SourceLink } from "./DoomSection";

const INLINE_LINK = "underline underline-offset-4 hover:text-[var(--doom-green)]";

function ComicRow({ comic }: { comic: DoomComic }) {
  return (
    <li
      className={`grid gap-x-8 gap-y-3 border-b-2 border-[var(--doom-line)] py-6 md:grid-cols-[8rem_minmax(0,1fr)_minmax(0,1.25fr)] ${
        comic.startHere ? "-mx-3 -mt-0.5 border-t-2 bg-[var(--doom-panel)] px-3 sm:-mx-4 sm:px-4 md:-mx-6 md:px-6" : ""
      }`}
    >
      <div className="flex items-baseline gap-3 md:block">
        <p
          className={`font-display text-2xl font-bold leading-none tracking-tight md:text-3xl ${
            comic.startHere ? "text-[var(--doom-green)]" : ""
          }`}
        >
          {comic.year}
        </p>
        <p className="text-xs text-[var(--doom-muted)] md:mt-2">{comic.length}</p>
      </div>

      <div>
        {comic.startHere && <p className="mb-1.5 text-sm font-bold text-[var(--doom-green)]">Start here</p>}
        <h4 className="font-display text-xl font-bold leading-tight tracking-tight">{comic.title}</h4>
        <dl className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-0.5 text-xs leading-relaxed sm:text-sm">
          <dt className="text-[var(--doom-muted)]">Writer</dt>
          <dd>{comic.writer}</dd>
          <dt className="text-[var(--doom-muted)]">Art</dt>
          <dd>{comic.artist}</dd>
        </dl>
      </div>

      <div className="text-sm leading-relaxed">
        <p>{comic.why}</p>
        {comic.ending && (
          <details className="mt-2">
            <summary className="min-h-9 w-fit cursor-pointer py-1.5 font-bold hover:text-[var(--doom-green)]">
              How it ends (spoilers)
            </summary>
            <p className="mb-2 border-l-2 border-[var(--doom-line)] py-1 pl-4">{comic.ending}</p>
          </details>
        )}
        {comic.onSiteList && (
          <p>
            <Link href="/comics" className={`inline-block py-2 ${INLINE_LINK}`}>
              On our comics page, in {comic.onSiteList}
            </Link>
          </p>
        )}
        <div className="mt-1 flex flex-wrap items-center gap-x-4 text-xs text-[var(--doom-muted)]">
          <span>Sources:</span>
          {comic.sources.map((source) => (
            <SourceLink key={source.href} href={source.href}>
              {source.label}
            </SourceLink>
          ))}
        </div>
      </div>
    </li>
  );
}

function ScreenEntry({ year, actor, film, note, current }: ScreenDoom) {
  return (
    <li
      className={`relative border-l-2 pb-7 pl-5 lg:border-l-0 lg:border-t-2 lg:pb-0 lg:pl-0 lg:pr-5 lg:pt-6 ${
        current ? "border-[var(--doom-green)]" : "border-[var(--doom-line)]"
      }`}
    >
      <span
        aria-hidden
        className={`absolute -left-[7px] top-2 size-3 lg:-top-[7px] lg:left-0 ${
          current ? "bg-[var(--doom-green)]" : "bg-[var(--doom-line)]"
        }`}
      />
      <p
        className={`font-display text-4xl font-bold leading-none tracking-tight lg:text-5xl ${
          current ? "text-[var(--doom-green)]" : ""
        }`}
      >
        {year}
      </p>
      <h4 className="mt-3 font-display text-lg font-bold leading-tight">{actor}</h4>
      <p className="mt-1 text-sm leading-snug">{film}</p>
      <p className="mt-2 text-sm leading-relaxed text-[var(--doom-muted)]">{note}</p>
    </li>
  );
}

export function DoomLegacy() {
  return (
    <DoomSection
      id="legacy"
      title="Doom before this film"
      lead="More than sixty years of comics, and three film actors before Robert Downey Jr."
    >
      <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">The comics to read first</h3>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed">
        Start with Books of Doom. If you only have one evening, read Triumph and Torment, which is a single book. These are
        comics stories, not hints about the plot of the film.
      </p>
      <ol className="mt-6 border-t-2 border-[var(--doom-line)]">
        {DOOM_COMICS.map((comic) => (
          <ComicRow key={comic.title} comic={comic} />
        ))}
      </ol>
      <p className="mt-4 text-sm">
        <Link href="/comics" className={`inline-block py-2 font-bold ${INLINE_LINK}`}>
          See all our comic reading lists
        </Link>
      </p>

      <h3 className="mt-14 font-display text-2xl font-bold tracking-tight sm:mt-20 sm:text-3xl">
        Doctor Doom on screen before Downey
      </h3>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed">Live-action films only. Cartoons and games are not counted.</p>
      <ol className="mt-8 pl-1.5 lg:grid lg:grid-cols-5 lg:pl-0">
        {SCREEN_DOOMS.map((entry) => (
          <ScreenEntry key={entry.year} {...entry} />
        ))}
      </ol>
      <div className="mt-6 flex flex-wrap items-center gap-x-4 text-xs text-[var(--doom-muted)]">
        <span>Sources:</span>
        {SCREEN_SOURCES.map((source) => (
          <SourceLink key={source.href} href={source.href}>
            {source.label}
          </SourceLink>
        ))}
      </div>
    </DoomSection>
  );
}
