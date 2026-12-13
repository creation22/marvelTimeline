import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuideLink } from "@/components/guides/GuideLink";
import { GuideProgress } from "@/components/guides/GuideProgress";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { TitleCard, TitleGrid } from "@/components/site/TitleCard";
import { WatchedButton } from "@/components/site/WatchedButton";
import type { CatalogItem } from "@/data/catalog";
import { WATCH_GUIDES, getGuideEntries, getGuideSummary, getWatchGuide } from "@/data/watch-guides";
import { moviePoster } from "@/lib/images";
import { jsonLd, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { getTitleDetails } from "@/lib/title-details";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return WATCH_GUIDES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getWatchGuide((await params).slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.title,
    description: guide.audience,
    path: `/guides/${guide.slug}`,
    image: moviePoster(getGuideEntries(guide)[0].item.slug),
  });
}

const TYPE_LABEL = { MOVIE: "Film", SERIES: "Series", SPECIAL: "Special" } satisfies Record<CatalogItem["mediaType"], string>;

/** "2012 · Film". The year is the release year, so it waits for checked details. */
function cardMeta(item: CatalogItem): string {
  const year = getTitleDetails(item.slug)?.releaseDate.slice(0, 4);
  return [year, TYPE_LABEL[item.mediaType]].filter(Boolean).join(" · ");
}

export default async function GuidePage({ params }: Props) {
  const guide = getWatchGuide((await params).slug);
  if (!guide) notFound();

  const entries = getGuideEntries(guide);
  const position = new Map(entries.map(({ item }, i) => [item.slug, i + 1]));
  const itemList = {
    "@type": "ItemList",
    name: guide.title,
    numberOfItems: entries.length,
    itemListElement: entries.map(({ item }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.title,
      url: `${SITE_URL}/movies/${item.slug}`,
    })),
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(itemList) }} />
      <Link
        href="/guides"
        className="mb-2 inline-flex min-h-9 items-center text-[12px] font-semibold underline underline-offset-4"
      >
        All watch guides
      </Link>
      <PageIntro title={guide.title}>
        <p>{guide.audience}</p>
        {guide.goodToKnow && <p className="mt-2">{guide.goodToKnow}</p>}
        <p className="mt-4 font-semibold text-[var(--pt-ink)]">
          {getGuideSummary(guide)} · <GuideProgress slugs={entries.map(({ item }) => item.slug)} />
        </p>
      </PageIntro>

      {guide.sections.map((section) => (
        <section key={section.heading} className="mb-8 sm:mb-10">
          <h2 className="mb-3 font-display text-xl font-bold tracking-tight sm:text-2xl">{section.heading}</h2>
          <TitleGrid>
            {section.entries.map(({ item, note }) => (
              <TitleCard
                key={item.slug}
                item={{ slug: item.slug, title: item.title, meta: cardMeta(item) }}
                badge={position.get(item.slug)}
              >
                {note && <p className="mb-2.5 text-[12px] leading-snug">{note}</p>}
                <WatchedButton slug={item.slug} title={item.title} className="w-full justify-center" />
              </TitleCard>
            ))}
          </TitleGrid>
        </section>
      ))}

      {guide.doomsdayNote && (
        <p className="pt-hard mb-8 p-3 text-[13px] leading-relaxed sm:mb-10 sm:p-4 sm:text-sm">
          {guide.doomsdayNote}{" "}
          <Link href="/doomsday" className="inline-block py-2 font-bold underline underline-offset-4">
            See what to watch before Doomsday
          </Link>
        </p>
      )}

      <section>
        <h2 className="mb-3 font-display text-xl font-bold tracking-tight sm:text-2xl">Other guides</h2>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <li>
            <GuideLink href="/" name="Chronological order" meta="The main timeline" />
          </li>
          {WATCH_GUIDES.filter((g) => g.slug !== guide.slug).map((g) => (
            <li key={g.slug}>
              <GuideLink href={`/guides/${g.slug}`} name={g.name} meta={getGuideSummary(g)} />
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
