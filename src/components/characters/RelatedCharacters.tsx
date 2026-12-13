import Link from "next/link";
import { characterThumb } from "@/lib/images";
import { getRelatedCharacters } from "./character-info";

export function RelatedCharacters({ slug }: { slug: string }) {
  const related = getRelatedCharacters(slug);
  if (related.length === 0) return null;
  return (
    <section className="mt-12">
      <h2 className="mb-3 font-display text-xl font-bold tracking-tight sm:text-2xl">Appears with</h2>
      <ul className="grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-2 sm:gap-3 lg:grid-cols-3">
        {related.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/characters/${c.slug}`}
              className="flex h-full min-h-14 items-center gap-3 border-2 border-[var(--pt-ink)] bg-white pr-2 hover:bg-[var(--pt-lime)]/40"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized 3 KB thumb */}
              <img
                src={characterThumb(c.slug)}
                alt=""
                width={56}
                height={56}
                loading="lazy"
                className="h-14 w-14 shrink-0 border-r-2 border-[var(--pt-ink)] object-cover object-[center_15%]"
              />
              <span className="min-w-0 py-1">
                <span className="block text-[13px] font-bold leading-tight">{c.name}</span>
                <span className="block text-[12px] text-[var(--pt-muted)]">
                  {c.shared === 1 ? "1 title together" : `${c.shared} titles together`}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
