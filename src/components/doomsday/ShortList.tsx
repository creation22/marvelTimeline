import Link from "next/link";
import { SafeNeoImage } from "@/components/showcase/SafeNeoImage";
import { WatchedButton } from "@/components/site/WatchedButton";
import { SHORT_LIST } from "@/data/doomsday";
import { moviePoster } from "@/lib/images";
import { DisneyPlusLink } from "./DisneyPlusLink";

export function ShortList() {
  return (
    <ol className="grid gap-4 md:grid-cols-2">
      {SHORT_LIST.map((item) => (
        <li key={item.title} className="pt-hard flex gap-3 p-3 sm:gap-4 sm:p-4">
          <div className="relative aspect-[2/3] w-20 shrink-0 self-start border-2 border-[var(--pt-ink)] sm:w-28">
            <SafeNeoImage src={moviePoster(item.entries[0].slug)} alt="" fill sizes="112px" className="object-cover" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-semibold text-[var(--pt-muted)]">{item.when}</p>
            <h3 className="mt-0.5 font-display text-lg font-bold leading-tight sm:text-xl">
              <Link href={`/movies/${item.entries[0].slug}`} className="underline-offset-2 hover:underline">
                {item.title}
              </Link>
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed">{item.why}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {item.entries.map((entry) => (
                <div key={entry.slug} className="flex flex-col gap-1">
                  {entry.label && <span className="text-[12px] font-semibold">{entry.label}</span>}
                  <WatchedButton slug={entry.slug} title={entry.label ? `${item.search}: ${entry.label}` : item.title} />
                </div>
              ))}
              <div className="self-end">
                <DisneyPlusLink title={item.search} />
              </div>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
