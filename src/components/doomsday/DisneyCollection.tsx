import { TitleCard, TitleGrid } from "@/components/site/TitleCard";
import { WatchedButton } from "@/components/site/WatchedButton";
import { DISNEY_COLLECTION } from "@/data/doomsday";
import { DisneyPlusLink } from "./DisneyPlusLink";

export function DisneyCollection() {
  return (
    <TitleGrid>
      {DISNEY_COLLECTION.map(({ position, slug, title, meta }) =>
        slug ? (
          <TitleCard key={slug} item={{ slug, title, meta }} badge={position}>
            <WatchedButton slug={slug} title={title} className="w-full justify-center px-1" />
          </TitleCard>
        ) : (
          <article key={title} className="pt-hard flex h-full flex-col items-start p-3">
            <span className="border-2 border-[var(--pt-ink)] bg-[var(--pt-lime)] px-1.5 py-0.5 text-[11px] font-bold">
              {position}
            </span>
            <h3 className="mt-3 font-display text-xl font-bold leading-tight">{title}</h3>
            <p className="mb-4 mt-1 text-[12px] text-[var(--pt-muted)]">{meta}</p>
            <p className="mb-4 text-[12px] leading-relaxed">Made before the MCU, so it is not on our timeline.</p>
            <div className="mt-auto">
              <DisneyPlusLink title={title} />
            </div>
          </article>
        )
      )}
    </TitleGrid>
  );
}
