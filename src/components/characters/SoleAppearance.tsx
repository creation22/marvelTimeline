import Link from "next/link";
import { SafeNeoImage } from "@/components/showcase/SafeNeoImage";
import { WatchedButton } from "@/components/site/WatchedButton";
import { moviePoster } from "@/lib/images";
import type { getAppearanceCards } from "./character-info";

/** Wide card for a character with one title: a lone poster in the five-column grid looks like something is missing. */
export function SoleAppearance({ item }: { item: ReturnType<typeof getAppearanceCards>[number] }) {
  return (
    <article className="pt-hard grid grid-cols-[2fr_3fr] sm:max-w-md lg:max-w-none">
      <Link
        href={`/movies/${item.slug}`}
        tabIndex={-1}
        aria-hidden
        className="relative aspect-[2/3] border-r-2 border-[var(--pt-ink)] bg-[var(--pt-ink)]/5"
      >
        <SafeNeoImage src={moviePoster(item.slug)} alt="" fill sizes="(min-width: 640px) 180px, 40vw" className="object-cover" />
      </Link>
      <div className="flex flex-col p-3 sm:p-4">
        <h3 className="font-display text-lg font-bold leading-snug">
          <Link href={`/movies/${item.slug}`} className="inline-block py-1 hover:underline">
            {item.title}
          </Link>
        </h3>
        <p className="mb-4 mt-1 text-[12px] leading-relaxed text-[var(--pt-muted)]">{item.meta}</p>
        {item.released && (
          <WatchedButton slug={item.slug} title={item.title} className="mt-auto w-full justify-center px-1" />
        )}
      </div>
    </article>
  );
}
