import type { CatalogItem } from "@/data/catalog";
import { getTimelineItems } from "@/lib/data";
import { moviePoster } from "@/lib/images";
import { isReleased } from "@/lib/release";
import { SITE_URL } from "@/lib/site";
import { formatRuntime, getTitleDetails } from "@/lib/title-details";

export const TYPE_LABEL = { MOVIE: "Film", SERIES: "Series", SPECIAL: "Special" } as const;

const MAX_DESCRIPTION = 160;

export interface Fact {
  label: string;
  value: string;
}

/** "Loki: Season 1" → "Loki", which is the name streaming services list. */
export function searchTitle(title: string): string {
  return title.split(": Season ")[0];
}

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });
}

function getFacts(item: CatalogItem, released: boolean): Fact[] {
  const d = getTitleDetails(item.slug);
  const isSeries = item.mediaType === "SERIES";
  const people = d?.directors ?? [];
  const peopleLabel = isSeries ? "Creator or head writer" : people.length > 1 ? "Directors" : "Director";

  // Anything we have no verified value for is left out, label and all.
  const facts: Array<Fact | false | undefined> = [
    { label: "Type", value: TYPE_LABEL[item.mediaType] },
    { label: "Phase", value: String(item.phase) },
    released && { label: "Set in", value: item.timelineDate },
    d && { label: isSeries ? "US premiere" : "US release", value: formatDate(d.releaseDate) },
    people.length > 0 && { label: peopleLabel, value: people.join(", ") },
    isSeries && d?.episodes !== undefined && { label: "Episodes", value: String(d.episodes) },
    d && d.runtimeMinutes > 0 && {
      label: isSeries ? "Runtime, all episodes" : "Runtime",
      value: formatRuntime(d.runtimeMinutes),
    },
  ];
  return facts.filter((f): f is Fact => Boolean(f));
}

function shorten(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 3);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.]$/, "")}...`;
}

/** Everything a title page shows, or undefined for an unknown slug. */
export function getTitleInfo(slug: string) {
  const items = getTimelineItems();
  const index = items.findIndex((i) => i.slug === slug);
  if (index === -1) return undefined;

  const item = items[index];
  const details = getTitleDetails(slug);
  const released = isReleased(slug);
  const { title } = item;
  const story = details?.story ?? item.overview;
  const creditScenes = released ? details?.creditScenes : undefined;
  const position = `${index + 1} of ${items.length}`;

  const lead = `${title} is number ${position} in the Marvel timeline.`;
  const opens = details ? ` It opens in US cinemas on ${formatDate(details.releaseDate)}.` : "";
  const description = released
    ? `${lead} ${shorten(story, MAX_DESCRIPTION - lead.length - 1)}`
    : `${lead}${opens} See the countdown and what to watch first.`;

  return {
    item,
    details,
    released,
    title,
    story,
    /** Undefined when we do not know them, or must not talk about them yet. */
    creditScenes,
    position,
    description,
    facts: getFacts(item, released),
    previous: items[index - 1],
    next: items[index + 1],
  };
}

export type TitleInfo = NonNullable<ReturnType<typeof getTitleInfo>>;

/** schema.org data for search engines. */
export function titleSchema({ item, details, title, description }: TitleInfo): Record<string, unknown> {
  const isSeries = item.mediaType === "SERIES";
  const people = details?.directors.map((name) => ({ "@type": "Person", name }));
  return {
    "@type": isSeries ? "TVSeries" : "Movie",
    name: title,
    url: `${SITE_URL}/movies/${item.slug}`,
    image: `${SITE_URL}${moviePoster(item.slug)}`,
    description,
    datePublished: details?.releaseDate,
    ...(isSeries
      ? { creator: people, numberOfEpisodes: details?.episodes }
      : { director: people, duration: details?.runtimeMinutes ? `PT${details.runtimeMinutes}M` : undefined }),
  };
}
