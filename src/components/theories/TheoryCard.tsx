import type { ReactNode } from "react";
import { TitleLink, titleName } from "@/components/lore/LoreLinks";
import { SafeNeoImage } from "@/components/showcase/SafeNeoImage";
import type { KnownTheory, ReaderTheory } from "@/data/fan-theories";
import { moviePoster } from "@/lib/images";

export function ReaderTheoryCard({ theory }: { theory: ReaderTheory }) {
  return (
    <Card theory={theory} byline={`Sent in by ${theory.by}`}>
      {theory.spoils ? (
        <details className="group">
          <summary className="inline-flex min-h-11 cursor-pointer list-none flex-wrap items-center gap-x-3 border-2 border-[var(--pt-ink)] bg-white px-3 py-2 font-bold hover:bg-[var(--pt-lime)] [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Read the theory</span>
            <span className="hidden group-open:inline">Close the theory</span>
            <span className="text-xs font-normal">Spoils {theory.spoils}</span>
          </summary>
          <div className="mt-3">
            <Paragraphs text={theory.text} />
          </div>
        </details>
      ) : (
        <Paragraphs text={theory.text} />
      )}
    </Card>
  );
}

export function KnownTheoryCard({
  theory,
  color,
  answerLabel,
}: {
  theory: KnownTheory;
  color: string;
  answerLabel: string;
}) {
  return (
    <Card theory={theory}>
      <Paragraphs text={theory.text} />
      <div
        className="border-2 border-[var(--pt-ink)] p-3"
        style={{ background: `color-mix(in srgb, ${color} 18%, white)` }}
      >
        <h4 className="font-display text-[15px] font-bold">{answerLabel}</h4>
        <p className="mt-1">{theory.answer}</p>
        <ul className="mt-1 flex flex-wrap gap-x-4">
          {theory.sources.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center text-xs underline underline-offset-2 hover:text-[var(--pt-red)]"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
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
      <div className="mt-4 space-y-4 text-[13px] leading-relaxed sm:text-sm">{children}</div>
    </article>
  );
}

function Paragraphs({ text }: { text: string[] }) {
  return (
    <div className="space-y-2 [overflow-wrap:anywhere]">
      {text.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}
