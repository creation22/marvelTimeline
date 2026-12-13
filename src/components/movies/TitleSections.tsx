import type { ReactNode } from "react";
import Link from "next/link";
import type { CatalogItem } from "@/data/catalog";
import { getCharacter } from "@/lib/data";
import { characterThumb } from "@/lib/images";
import type { Fact } from "./title-info";

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="mb-3 font-display text-xl font-bold tracking-tight sm:text-2xl">{title}</h2>
      {children}
    </section>
  );
}

export function TitleFacts({ facts }: { facts: Fact[] }) {
  return (
    <dl className="pt-hard grid content-start gap-x-6 gap-y-2.5 self-start p-3 sm:grid-cols-2 sm:gap-y-4 sm:p-5 lg:grid-cols-3">
      {facts.map((f) => (
        <div key={f.label}>
          <dt className="text-[12px] text-[var(--pt-muted)]">{f.label}</dt>
          <dd className="text-[13px] font-bold leading-snug sm:text-[15px]">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function TitleCharacters({ slugs }: { slugs: string[] }) {
  return (
    <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
      {slugs.map((slug) => {
        const character = getCharacter(slug);
        if (!character) return null;
        return (
          <li key={slug}>
            <Link
              href={`/characters/${slug}`}
              className="flex h-full min-h-12 items-center gap-2.5 border-2 border-[var(--pt-ink)] bg-white pr-2 hover:bg-[var(--pt-lime)]/40"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized 3 KB thumb */}
              <img
                src={characterThumb(slug)}
                alt=""
                width={48}
                height={48}
                loading="lazy"
                className="h-12 w-12 shrink-0 self-start border-r-2 border-[var(--pt-ink)] object-cover object-[center_15%]"
              />
              <span className="min-w-0 py-1 text-[13px] font-bold leading-tight">{character.name}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function CreditScenes({ scenes }: { scenes: string[] }) {
  if (scenes.length === 0) return <p className="text-sm">There are no credit scenes.</p>;
  return (
    <details className="pt-hard max-w-2xl">
      <summary className="min-h-11 cursor-pointer px-4 py-3 text-sm font-bold hover:bg-[var(--pt-lime)]/40">
        {scenes.length === 1 ? "1 credit scene" : `${scenes.length} credit scenes`} (spoilers)
      </summary>
      <ol className="list-decimal space-y-3 border-t-2 border-[var(--pt-ink)] py-4 pl-9 pr-4 text-sm leading-relaxed">
        {scenes.map((scene) => (
          <li key={scene}>{scene}</li>
        ))}
      </ol>
    </details>
  );
}

function NeighbourLink({ item, label, className }: { item: CatalogItem; label: string; className?: string }) {
  return (
    <Link href={`/movies/${item.slug}`} className={`pt-hard group block p-3 sm:p-4 ${className ?? ""}`}>
      <span className="block text-[12px] text-[var(--pt-muted)]">{label}</span>
      <span className="mt-1 block font-display text-[15px] font-bold leading-snug group-hover:underline sm:text-lg">
        {item.title}
      </span>
    </Link>
  );
}

export function TimelineNeighbours({ previous, next }: { previous?: CatalogItem; next?: CatalogItem }) {
  return (
    <nav aria-label="Previous and next in the timeline" className="mt-12 grid grid-cols-2 gap-3 sm:gap-5">
      {previous && <NeighbourLink item={previous} label="Previous in the timeline" />}
      {next && <NeighbourLink item={next} label="Next in the timeline" className="col-start-2 text-right" />}
    </nav>
  );
}
