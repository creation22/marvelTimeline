import Link from "next/link";
import { SafeNeoImage } from "@/components/showcase/SafeNeoImage";
import type { McuEvent } from "@/data/mcu-events";
import { characterThumb, moviePoster } from "@/lib/images";
import { textOn } from "./lore-colors";
import { CharacterLink, LINK, TitleLink, titleName } from "./LoreLinks";

export function EventSection({ event, color }: { event: McuEvent; color: string }) {
  const mainTitle = event.titles[0];
  return (
    <section id={event.slug} aria-labelledby={`${event.slug}-name`} className="pt-hard scroll-mt-28">
      <header
        className="border-b-2 border-[var(--pt-ink)] px-4 py-3.5 sm:px-6 sm:py-5"
        style={{ background: color, color: textOn(color) }}
      >
        <p className="text-[13px] font-bold sm:text-sm">{event.when}</p>
        <h3
          id={`${event.slug}-name`}
          className="mt-1 font-display text-[24px] font-bold leading-[1.05] tracking-tight sm:text-4xl"
        >
          {event.name}
        </h3>
      </header>

      <div className="grid gap-5 p-4 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-8 sm:p-6">
        <Link
          href={`/movies/${mainTitle}`}
          className="relative block aspect-[2/3] w-28 self-start overflow-hidden border-2 border-[var(--pt-ink)] sm:w-full"
        >
          <SafeNeoImage
            src={moviePoster(mainTitle)}
            alt={`${titleName(mainTitle)} poster`}
            fill
            sizes="(min-width: 640px) 180px, 112px"
            className="object-cover"
          />
        </Link>

        <div className="max-w-3xl space-y-4 text-[13px] leading-relaxed sm:text-sm">
          <div className="space-y-2">
            {event.what.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div
            className="border-2 border-[var(--pt-ink)] p-3 sm:p-4"
            style={{ background: `color-mix(in srgb, ${color} 18%, white)` }}
          >
            <h4 className="font-display text-[15px] font-bold">Why it matters</h4>
            <p className="mt-1">{event.why}</p>
            {event.more && (
              <Link href={event.more.href} className={LINK}>
                {event.more.label}
              </Link>
            )}
          </div>
          <div>
            <h4 className="font-display text-[15px] font-bold">Watch</h4>
            <ul className="flex flex-wrap gap-x-5">
              {event.titles.map((slug) => (
                <li key={slug}>
                  <TitleLink slug={slug} />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-[15px] font-bold">Main characters</h4>
            <ul className="mt-2 grid gap-x-5 gap-y-2 sm:grid-cols-2">
              {event.characters.map((slug) => (
                <li key={slug} className="flex items-center gap-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized 3 KB thumb */}
                  <img
                    src={characterThumb(slug)}
                    alt=""
                    width={40}
                    height={40}
                    loading="lazy"
                    className="h-10 w-10 shrink-0 border-2 border-[var(--pt-ink)] object-cover object-top"
                    style={{ background: color }}
                  />
                  <CharacterLink slug={slug} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
