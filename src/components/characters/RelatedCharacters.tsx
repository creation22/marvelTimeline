import Link from "next/link";
import { characterThumb } from "@/lib/images";
import { getAppearances, getRelatedCharacters, portraitCrop } from "./character-info";

export function RelatedCharacters({ slug }: { slug: string }) {
  const related = getRelatedCharacters(slug);
  if (related.length === 0) return null;
  // With one title, every card would say "1 title together".
  const showCount = getAppearances(slug).length > 1;
  return (
    <section className="@container">
      <h2 className="mb-4 font-display text-xl font-bold tracking-tight sm:text-2xl">Appears with</h2>
      <ul className="grid grid-cols-1 gap-3 @md:grid-cols-2 @4xl:grid-cols-3">
        {related.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/characters/${c.slug}`}
              className="flex h-full min-h-14 items-center gap-3 border-2 border-[var(--pt-ink)] bg-white pr-2 hover:bg-[var(--pt-lime)]/40"
            >
              <span className="h-14 w-14 shrink-0 overflow-hidden border-r-2 border-[var(--pt-ink)]">
                {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized 3 KB thumb */}
                <img
                  src={characterThumb(c.slug)}
                  alt=""
                  width={56}
                  height={56}
                  loading="lazy"
                  className={`h-full w-full object-cover ${portraitCrop(c.slug)}`}
                />
              </span>
              <span className="min-w-0 py-1">
                <span className="block text-[13px] font-bold leading-tight">{c.name}</span>
                {showCount && (
                  <span className="block text-[12px] text-[var(--pt-muted)]">
                    {c.shared === 1 ? "1 title together" : `${c.shared} titles together`}
                  </span>
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
