import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppearanceProgress } from "@/components/characters/AppearanceProgress";
import { getAppearanceCards, getIntro, portraitCrop, uniqueName } from "@/components/characters/character-info";
import { DoomPageLink } from "@/components/characters/DoomPageLink";
import { RelatedCharacters } from "@/components/characters/RelatedCharacters";
import { SoleAppearance } from "@/components/characters/SoleAppearance";
import { SafeNeoImage } from "@/components/showcase/SafeNeoImage";
import { JsonLd } from "@/components/site/JsonLd";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { TitleCard, TitleGrid } from "@/components/site/TitleCard";
import { WatchedButton } from "@/components/site/WatchedButton";
import { getAllCharacters, getCharacter, getCharacterPowers, getCharacterStory } from "@/lib/data";
import { characterHero } from "@/lib/images";
import { breadcrumbs, pageMetadata, titleList } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCharacters().map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!getCharacter(slug)) notFound();

  const name = uniqueName(slug);
  const titles = getAppearanceCards(slug);
  const description = `${getIntro(slug)} ${
    titles.length > 1
      ? `See ${titles.length === 2 ? "both" : `all ${titles.length}`} Marvel movies and shows with ${name} in order.`
      : `See their powers, story and role in ${titles[0].title}.`
  }`;
  return pageMetadata({
    title: `${name}: Movies and Shows in Order`,
    description,
    path: `/characters/${slug}`,
    image: characterHero(slug),
  });
}

const H2 = "text-balance font-display text-xl font-bold tracking-tight sm:text-2xl";

export default async function CharacterPage({ params }: Props) {
  const { slug } = await params;
  const character = getCharacter(slug);
  if (!character) notFound();

  const { name, realName, affiliation, status } = character;
  const powers = getCharacterPowers(slug);
  const story = getCharacterStory(slug);
  const titles = getAppearanceCards(slug);

  const facts = [
    { label: "Real name", value: realName !== name && realName },
    // The catalog writes "None" for characters without a team.
    { label: "Affiliation", value: affiliation !== "None" && affiliation },
    { label: "Movies and shows", value: String(titles.length) },
  ].filter((f) => f.value);

  // With no real name and no team, the facts box would hold only a count, so the powers take its place.
  const hasFacts = facts.length > 1;
  const powersSection = powers.length > 0 && (
    <section>
      <h2 className={`mb-2 ${H2}`}>Powers and skills</h2>
      <ul className="list-disc space-y-1 pl-5 text-sm sm:columns-2">
        {powers.map((power) => (
          <li key={power}>{power}</li>
        ))}
      </ul>
    </section>
  );

  // One or two titles leave most of a full-width row empty, so "Appears with" sits beside them instead.
  const few = titles.length <= 2;
  const cards = titles.map((t, i) => (
    <TitleCard key={t.slug} item={t} badge={i + 1}>
      {t.released && <WatchedButton slug={t.slug} title={t.title} className="w-full justify-center px-1" />}
    </TitleCard>
  ));

  return (
    <PageShell>
      <JsonLd
        data={breadcrumbs({ name: "Characters", path: "/characters" }, { name: uniqueName(slug), path: `/characters/${slug}` })}
      />
      <JsonLd data={titleList(`${uniqueName(slug)}: movies and shows in order`, titles)} />
      <Link
        href="/characters"
        className="mb-4 inline-flex min-h-9 items-center gap-2 text-[13px] font-bold"
      >
        <span aria-hidden>←</span>
        <span className="underline underline-offset-4">All characters</span>
      </Link>

      <PageIntro title={name} />

      <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-4 sm:gap-x-6 md:grid-cols-[260px_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:gap-x-8">
        <div className="pt-hard relative aspect-[3/4] self-start overflow-hidden md:row-span-2">
          <SafeNeoImage
            src={characterHero(slug)}
            alt={`Portrait of ${name}`}
            fill
            sizes="(min-width: 768px) 260px, 40vw"
            className={`object-cover ${portraitCrop(slug)}`}
            priority
          />
        </div>

        {hasFacts ? (
          <dl className="pt-hard grid content-start gap-x-6 gap-y-3 p-3 sm:grid-cols-2 sm:self-start sm:p-5 lg:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-[12px] text-[var(--pt-muted)]">{f.label}</dt>
                <dd className="text-[13px] font-bold leading-snug sm:text-[15px]">{f.value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          powersSection
        )}

        <div className="col-span-2 mt-6 space-y-6 md:col-span-1 md:col-start-2">
          {slug === "doctor-doom" && <DoomPageLink />}

          {hasFacts && powersSection}

          <section>
            <h2 className={`mb-3 ${H2}`}>Story</h2>
            <p className="mb-3 max-w-2xl text-pretty text-sm leading-relaxed">{getIntro(slug)}</p>
            <details className="pt-hard">
              <summary className="min-h-11 cursor-pointer px-4 py-3 text-sm font-bold hover:bg-[var(--pt-lime)]/40">
                Full story and status (spoilers)
              </summary>
              <div className="space-y-3 border-t-2 border-[var(--pt-ink)] p-4 text-sm leading-relaxed">
                <p className="max-w-2xl text-pretty">{story}</p>
                <p>
                  <span className="font-bold">Status:</span> {status.charAt(0) + status.slice(1).toLowerCase()}
                </p>
              </div>
            </details>
          </section>
        </div>
      </div>

      <div className={few ? "mt-12 grid grid-cols-1 gap-y-12 lg:grid-cols-[434px_minmax(0,1fr)] lg:gap-x-8" : "mt-12 space-y-12"}>
        <section>
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h2 className={H2}>{few ? "Appears in" : `${name}\u2019s movies and shows in order`}</h2>
            {titles.length > 1 && (
              <AppearanceProgress slugs={titles.filter((t) => t.released).map((t) => t.slug)} />
            )}
          </div>
          {titles.length === 1 ? (
            <SoleAppearance item={titles[0]} />
          ) : few ? (
            <div className="grid grid-cols-2 gap-3 sm:max-w-md lg:max-w-none">{cards}</div>
          ) : (
            <TitleGrid>{cards}</TitleGrid>
          )}
        </section>

        <RelatedCharacters slug={slug} />
      </div>
    </PageShell>
  );
}
