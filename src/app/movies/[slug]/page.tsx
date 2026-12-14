import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTitleInfo, searchTitle, titleSchema } from "@/components/movies/title-info";
import {
  CreditScenes,
  Section,
  TimelineNeighbours,
  TitleCharacters,
  TitleFacts,
} from "@/components/movies/TitleSections";
import { SafeNeoImage } from "@/components/showcase/SafeNeoImage";
import { JsonLd } from "@/components/site/JsonLd";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { WatchedButton } from "@/components/site/WatchedButton";
import { getTimelineItems } from "@/lib/data";
import { moviePoster } from "@/lib/images";
import { MAX_TITLE_LENGTH, breadcrumbs, pageMetadata } from "@/lib/seo";
import { getPrimaryWatchLink } from "@/lib/watch";

export const dynamicParams = false;

export function generateStaticParams() {
  return getTimelineItems().map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

/** Most detailed first. The page title uses the first one that fits in search results. */
const CREDIT_SCENE_TOPICS = [
  "Story, Timeline Order and Credit Scenes",
  "Timeline Order and Credit Scenes",
  "Timeline and Credit Scenes",
];
const TOPICS = ["Story and Timeline Order", "Timeline Order"];
const UPCOMING_TOPICS = ["Release Date and What to Watch First", "Release Date"];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const info = getTitleInfo(slug);
  if (!info) notFound();

  const year = info.details ? ` (${info.details.releaseDate.slice(0, 4)})` : "";
  const releasedTopics = info.creditScenes ? [...CREDIT_SCENE_TOPICS, ...TOPICS] : TOPICS;
  const topics = info.released ? releasedTopics : UPCOMING_TOPICS;
  // The longest names only fit without the year.
  const titles = [year, ""].flatMap((y) => topics.map((t) => `${info.title}${y}: ${t}`));
  return pageMetadata({
    title: titles.find((t) => t.length <= MAX_TITLE_LENGTH) ?? titles[titles.length - 1],
    description: info.description,
    path: `/movies/${slug}`,
    image: moviePoster(slug),
  });
}

const ACTION = "min-h-11 text-[12px]!";

export default async function TitlePage({ params }: Props) {
  const { slug } = await params;
  const info = getTitleInfo(slug);
  if (!info) notFound();

  const { item, released, title, creditScenes } = info;
  const watch = getPrimaryWatchLink(searchTitle(title));

  return (
    <PageShell>
      <JsonLd data={titleSchema(info)} />
      <JsonLd data={breadcrumbs({ name: title, path: `/movies/${slug}` })} />

      <Link
        href={`/#${slug}`}
        className="mb-4 inline-flex min-h-9 items-center gap-2 text-[13px] font-bold underline underline-offset-4"
      >
        <span aria-hidden>←</span> Back to the timeline
      </Link>

      <PageIntro eyebrow={`${info.position} in the timeline`} title={title} />

      <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-4 sm:gap-x-6 md:grid-cols-[260px_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:gap-x-8">
        <div className="pt-hard relative aspect-[2/3] self-start overflow-hidden md:row-span-2">
          <SafeNeoImage
            src={moviePoster(slug)}
            alt={`${title} poster`}
            fill
            sizes="(min-width: 768px) 260px, 40vw"
            className="object-cover"
            priority
          />
        </div>

        <TitleFacts facts={info.facts} />

        <div className="col-span-2 mt-6 md:col-span-1 md:col-start-2">
          <div className="flex flex-wrap gap-3">
            {released ? (
              <>
                {watch && (
                  <a href={watch.url} target="_blank" rel="noopener noreferrer" className={`pt-watch-primary ${ACTION}`}>
                    Find on {watch.platform} <span aria-hidden>↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
                <WatchedButton slug={slug} title={title} className={ACTION} />
              </>
            ) : (
              <Link href="/doctor-doom" className={`pt-watch-primary ${ACTION}`}>
                Countdown and what to watch first
              </Link>
            )}
          </div>

          <Section title={released ? "Story" : "About this film"}>
            <p className="max-w-2xl text-sm leading-relaxed sm:text-[15px]">{info.story}</p>
          </Section>

          {info.placement && (
            <Section title={`When does ${title} take place?`}>
              <p className="max-w-2xl text-sm leading-relaxed sm:text-[15px]">{info.placement}</p>
            </Section>
          )}

          <Section title={released ? "Main characters" : "Some of the confirmed characters"}>
            <TitleCharacters slugs={item.featuredCharacters} />
          </Section>

          {creditScenes && (
            <Section title="Credit scenes">
              <CreditScenes scenes={creditScenes} />
            </Section>
          )}
        </div>
      </div>

      <TimelineNeighbours previous={info.previous} next={info.next} />
    </PageShell>
  );
}
