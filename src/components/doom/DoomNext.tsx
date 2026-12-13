import Link from "next/link";
import { SafeNeoImage } from "@/components/showcase/SafeNeoImage";
import { WatchedButton } from "@/components/site/WatchedButton";
import { DOOM_FAQ, FOR_DOOM, START_HERE, type WatchPick } from "@/data/doom/next";
import { RUSSO_INTERVIEW_URL } from "@/data/doomsday";
import { moviePoster } from "@/lib/images";
import { jsonLd } from "@/lib/seo";
import { DoomSection, SourceLink } from "./DoomSection";

const faqSchema = {
  "@type": "FAQPage",
  mainEntity: DOOM_FAQ.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

/** The shared button is drawn for the cream pages, so its colours are swapped here. */
const watchedOnDark =
  "border-[var(--doom-line)] bg-transparent text-[var(--doom-ink)] hover:bg-[var(--doom-line)] aria-pressed:border-[var(--doom-green)] aria-pressed:bg-[var(--doom-green)] aria-pressed:text-[var(--doom-bg)] aria-pressed:hover:bg-[var(--doom-green)]";

const ctaBase =
  "flex min-h-12 items-center justify-center border-2 border-[var(--doom-green)] px-5 py-3 text-center font-display text-base font-bold sm:text-lg";

function Poster({ slug, className, sizes }: { slug: string; className: string; sizes: string }) {
  return (
    <Link
      href={`/movies/${slug}`}
      tabIndex={-1}
      aria-hidden
      className={`relative block aspect-[2/3] shrink-0 border-2 border-[var(--doom-line)] hover:border-[var(--doom-green)] ${className}`}
    >
      <SafeNeoImage src={moviePoster(slug)} alt="" fill sizes={sizes} className="object-cover" />
    </Link>
  );
}

function PickText({ pick }: { pick: WatchPick }) {
  return (
    <>
      <h3 className="font-display text-xl font-bold leading-tight sm:text-3xl">
        <Link href={`/movies/${pick.entries[0].slug}`} className="underline-offset-4 hover:underline">
          {pick.title}
        </Link>
      </h3>
      <p className="mt-1.5 text-xs text-[var(--doom-muted)]">{pick.length}</p>
      <p className="mt-3 text-sm leading-relaxed">{pick.why}</p>
      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-3">
        {pick.entries.map(({ slug, label }) => (
          <li key={slug}>
            {label && (
              <Link href={`/movies/${slug}`} className="flex min-h-9 items-center text-xs font-bold underline underline-offset-2">
                {label}
              </Link>
            )}
            <WatchedButton slug={slug} title={label ? `${pick.title}: ${label}` : pick.title} className={watchedOnDark} />
          </li>
        ))}
      </ul>
    </>
  );
}

export function DoomNext() {
  return (
    <DoomSection
      id="next"
      title="Before you meet him"
      lead={
        <p>
          Short on time? Watch Endgame and Loki. Those are the two titles{" "}
          <a
            href={RUSSO_INTERVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--doom-ink)] underline underline-offset-2 hover:text-[var(--doom-green)]"
          >
            co-director Joe Russo named
          </a>
          . Then add First Steps, our pick for Doom himself.
        </p>
      }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />

      {/* On wide screens the links sit under the list, beside the tall First Steps panel. */}
      <div className="grid gap-8 lg:grid-cols-[7fr_4fr] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-0">
        <ol>
          {START_HERE.map((pick) => (
            <li key={pick.title} className="flex gap-4 border-t-2 border-[var(--doom-line)] py-6 sm:gap-6 lg:py-8">
              <Poster slug={pick.entries[0].slug} className="w-24 self-start sm:w-40" sizes="(min-width: 640px) 160px, 96px" />
              <div className="min-w-0 flex-1">
                <PickText pick={pick} />
              </div>
            </li>
          ))}
        </ol>

        <div className="border-2 border-[var(--doom-green)] bg-[var(--doom-panel)] p-4 sm:flex sm:gap-6 sm:p-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:block">
          <Poster
            slug={FOR_DOOM.entries[0].slug}
            className="mb-5 w-full sm:w-56 sm:self-start lg:w-full"
            sizes="(min-width: 1024px) 340px, (min-width: 640px) 224px, 90vw"
          />
          <div className="min-w-0 flex-1">
            <p className="mb-2 text-xs font-bold text-[var(--doom-green)]">The one to watch for Doom</p>
            <PickText pick={FOR_DOOM} />
          </div>
        </div>

        <div className="border-t-2 border-[var(--doom-line)] pt-6 lg:pt-8">
          <p className="max-w-xl text-sm leading-relaxed">
            Got more time? Our watch guides put the films and shows in order. The planner turns your picks into a daily schedule.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Link href="/guides" className={`${ctaBase} bg-[var(--doom-green)] text-[var(--doom-bg)] hover:bg-[var(--doom-ink)]`}>
              See the watch guides
            </Link>
            <Link href="/planner" className={`${ctaBase} text-[var(--doom-ink)] hover:bg-[var(--doom-panel)]`}>
              Plan it day by day
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-16 sm:mt-24 lg:grid lg:grid-cols-[4fr_8fr] lg:gap-12">
        <h3 className="font-display text-2xl font-bold leading-tight sm:text-3xl">Quick answers</h3>
        <div className="mt-5 lg:mt-0">
          {DOOM_FAQ.map(({ id, q, a, source }) => (
            <div key={q} id={id} className="scroll-mt-24 border-t-2 border-[var(--doom-line)] py-5">
              <h4 className="font-display text-lg font-bold leading-snug sm:text-xl">{q}</h4>
              <p className="mt-2 text-sm leading-relaxed">{a}</p>
              <div className="mt-1">
                <SourceLink href={source.href}>{source.label}</SourceLink>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DoomSection>
  );
}
