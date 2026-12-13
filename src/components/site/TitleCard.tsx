import type { ReactNode } from "react";
import Link from "next/link";
import { SafeNeoImage } from "@/components/showcase/SafeNeoImage";
import { moviePoster } from "@/lib/images";

export interface TitleCardItem {
  slug: string;
  title: string;
  /** Small line under the title, e.g. "2012 · Film" */
  meta?: string;
}

/** Poster card linking to a title's page. Lay out in a grid with <TitleGrid>. */
export function TitleCard({ item, badge, children }: { item: TitleCardItem; badge?: ReactNode; children?: ReactNode }) {
  return (
    <article className="pt-hard flex h-full flex-col overflow-hidden">
      <Link href={`/movies/${item.slug}`} className="group block flex-1">
        <div className="relative aspect-[2/3] overflow-hidden border-b-2 border-[var(--pt-ink)] bg-[var(--pt-ink)]/5">
          <SafeNeoImage
            src={moviePoster(item.slug)}
            alt={`${item.title} poster`}
            fill
            sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 45vw"
            className="object-cover"
          />
          {badge && (
            <span className="absolute left-2 top-2 border-2 border-[var(--pt-ink)] bg-[var(--pt-lime)] px-1.5 py-0.5 text-[11px] font-bold">
              {badge}
            </span>
          )}
        </div>
        <div className="p-2.5 sm:p-3">
          <h3 className="font-display text-[13px] font-bold leading-snug group-hover:underline sm:text-[15px]">{item.title}</h3>
          {item.meta && <p className="mt-1 text-[11px] text-[var(--pt-muted)]">{item.meta}</p>}
        </div>
      </Link>
      {children && <div className="px-2.5 pb-2.5 sm:px-3 sm:pb-3">{children}</div>}
    </article>
  );
}

export function TitleGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">{children}</div>;
}
