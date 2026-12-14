import type { ReactNode } from "react";
import { TitleLink, titleName } from "@/components/lore/LoreLinks";
import { SafeNeoImage } from "@/components/showcase/SafeNeoImage";
import type { KnownTheory, ReaderTheory, TheoryGroup } from "@/data/fan-theories";
import { moviePoster } from "@/lib/images";

export function ReaderTheoryCard({ theory }: { theory: ReaderTheory }) {
  return (
    <Card theory={theory} byline={`Sent in by ${theory.by}`}>
      <Story theory={theory} />
    </Card>
  );
}

export function KnownTheoryCard({ theory, group }: { theory: KnownTheory; group: TheoryGroup }) {
  return (
    <Card theory={theory}>
      <Story theory={theory} />
      <div
        className="border-2 border-[var(--pt-ink)] p-3"
        style={{ background: `color-mix(in srgb, ${group.color} 18%, white)` }}
      >
        <h4 className="font-display text-[15px] font-bold">{group.answerLabel}</h4>
        <p className="mt-1">{theory.answer}</p>
      </div>
      <p className="text-xs text-[var(--pt-muted)]">Based on: {theory.sources.map(({ name }) => name).join("; ")}</p>
    </Card>
  );
}

function Card({
  theory,
  byline,
  children,
}: {
  theory: KnownTheory | ReaderTheory;
  byline?: string;
  children: ReactNode;
}) {
  const body = <div className="mt-4 space-y-4 text-[13px] leading-relaxed sm:text-sm">{children}</div>;
  return (
    <article id={theory.slug} aria-labelledby={`${theory.slug}-title`} className="pt-hard h-full scroll-mt-28 p-4 sm:p-5">
      <div className="flex gap-4">
        <div className="relative aspect-[2/3] w-16 shrink-0 self-start overflow-hidden border-2 border-[var(--pt-ink)] sm:w-20">
          <SafeNeoImage
            src={moviePoster(theory.titles[0])}
            alt={`${titleName(theory.titles[0])} poster`}
            fill
            sizes="80px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <h3
            id={`${theory.slug}-title`}
            className="font-display text-xl font-bold leading-tight tracking-tight text-balance [overflow-wrap:anywhere] sm:text-2xl"
          >
            {theory.title}
          </h3>
          {byline && <p className="mt-1 text-[13px] font-semibold text-[var(--pt-muted)]">{byline}</p>}
          <ul className="mt-1 flex flex-wrap gap-x-4 text-[13px]">
            {theory.titles.map((slug) => (
              <li key={slug}>
                <TitleLink slug={slug} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      {theory.spoils ? (
        <details className="group mt-4">
          <summary className="inline-flex min-h-11 cursor-pointer list-none flex-wrap items-center gap-x-3 border-2 border-[var(--pt-ink)] bg-white px-3 py-2 text-[13px] font-bold hover:bg-[var(--pt-lime)] sm:text-sm [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Read the theory</span>
            <span className="hidden group-open:inline">Close the theory</span>
            <span className="text-xs font-normal">Spoils {theory.spoils}</span>
          </summary>
          {body}
        </details>
      ) : (
        body
      )}
    </article>
  );
}

function Story({ theory: { text, why } }: { theory: KnownTheory | ReaderTheory }) {
  return (
    <>
      <div className="space-y-2 [overflow-wrap:anywhere]">
        {text.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      {why && (
        <div className="[overflow-wrap:anywhere]">
          <h4 className="font-display text-[15px] font-bold">Why fans think so</h4>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            {why.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
