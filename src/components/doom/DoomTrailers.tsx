import Image from "next/image";
import {
  FINAL_TRAILER,
  HELL_LINE,
  OFFICIAL_TRAILER,
  SCENES,
  SPECIAL_LOOK,
  type Scene,
  type Trailer,
} from "@/data/doom/trailers";
import { DoomSection, SourceLink } from "./DoomSection";

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function DoomTrailers() {
  return (
    <DoomSection
      id="trailers"
      title="What the trailers show"
      lead="His own words, in the order Marvel released them. Official trailers only, no leaks."
    >
      <TrailerRow trailer={OFFICIAL_TRAILER} quoteSize="text-[clamp(1.5rem,3.3vw,2.4rem)] leading-[1.15]" />
      <TrailerRow trailer={SPECIAL_LOOK} quoteSize="text-[clamp(1.9rem,4.6vw,3.4rem)] leading-[1.05]" />
      <HellLine />
      <TrailerRow trailer={FINAL_TRAILER} quoteSize="text-[clamp(2.5rem,7.4vw,5.5rem)] leading-[0.95]" />

      <div className="mt-8 grid gap-x-12 gap-y-6 sm:mt-14 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">What you see him do</h3>
        <ul className="border-t-2 border-[var(--doom-line)]">
          {SCENES.map((scene) => (
            <SceneRow key={scene.title} scene={scene} />
          ))}
        </ul>
      </div>
    </DoomSection>
  );
}

function TrailerRow({ trailer, quoteSize }: { trailer: Trailer; quoteSize: string }) {
  const { name, watchLabel, date, length, href, quote, context, sources } = trailer;
  return (
    <div className="grid gap-x-12 gap-y-6 border-t-2 border-[var(--doom-line)] py-8 sm:py-12 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <div>
        <h3 className="font-display text-xl font-bold leading-tight">{name}</h3>
        <time dateTime={date} className="mt-1 block text-sm text-[var(--doom-green)]">
          {dateFormat.format(new Date(date))}
        </time>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-11 items-center border-2 border-[var(--doom-line)] px-3 text-xs font-bold hover:border-[var(--doom-green)]"
        >
          <span>
            Watch<span className="sr-only"> {watchLabel}</span> on YouTube, {length}
          </span>
        </a>
      </div>
      <figure>
        <blockquote className={`text-balance font-display font-bold tracking-[-0.03em] ${quoteSize}`}>“{quote}”</blockquote>
        <figcaption className="mt-5 text-sm leading-relaxed text-[var(--doom-muted)]">
          {context}
          <Sources sources={sources} />
        </figcaption>
      </figure>
    </div>
  );
}

/** The loudest line on the page. From sm up, both lines are sized to run the full width of the picture. */
function HellLine() {
  return (
    <figure className="relative mb-8 border-2 border-[var(--doom-line)] bg-black sm:mb-12">
      <div className="relative aspect-[10/11] sm:aspect-[5/4]">
        <Image
          src="/images/doom/doom-sorcery.webp"
          alt="Doctor Doom in his metal mask and green hood, green energy at his hand, with two Sentinels behind him"
          fill
          sizes="(min-width: 1152px) 1104px, 100vw"
          className="object-cover object-right-top"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(to_bottom,transparent,rgb(0_0_0/0.75)_55%,#000)]"
        />
      </div>
      <div className="relative -mt-28 px-4 pb-5 sm:absolute sm:inset-x-0 sm:bottom-0 sm:mt-0 sm:px-6 sm:pb-6">
        <blockquote className="font-display font-bold tracking-[-0.045em]">
          <span className="block text-[min(12.4vw,4.5rem)] leading-[0.9] sm:text-[min(9.1vw,6.6rem)]">
            “{HELL_LINE.lines[0]}
          </span>{" "}
          <span className="mt-2 block text-[min(18.5vw,7rem)] leading-[0.86] text-[var(--doom-green)] sm:text-[min(12vw,8.7rem)]">
            {HELL_LINE.lines[1]}”
          </span>
        </blockquote>
        <figcaption className="mt-5 text-sm leading-relaxed">
          {HELL_LINE.context}
          <Sources sources={HELL_LINE.sources} />
        </figcaption>
      </div>
    </figure>
  );
}

function SceneRow({ scene }: { scene: Scene }) {
  return (
    <li className="grid gap-x-8 gap-y-2 border-b-2 border-[var(--doom-line)] py-5 md:grid-cols-2">
      <h4 className="text-balance font-display text-xl font-bold leading-tight tracking-[-0.01em] sm:text-2xl">{scene.title}</h4>
      <div className="text-sm leading-relaxed">
        <p>{scene.text}</p>
        <Sources sources={scene.sources} />
      </div>
    </li>
  );
}

function Sources({ sources }: { sources: { label: string; href: string }[] }) {
  return (
    <span className="mt-1 flex flex-wrap items-center gap-x-4 text-xs text-[var(--doom-muted)]">
      <span>Sources:</span>
      {sources.map((source) => (
        <SourceLink key={source.href} href={source.href}>
          {source.label}
        </SourceLink>
      ))}
    </span>
  );
}
