import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppearanceProgress } from "@/components/characters/AppearanceProgress";
import { getAppearanceCards, uniqueName } from "@/components/characters/character-info";
import { RelatedCharacters } from "@/components/characters/RelatedCharacters";
import { SafeNeoImage } from "@/components/showcase/SafeNeoImage";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { TitleCard, TitleGrid } from "@/components/site/TitleCard";
import { WatchedButton } from "@/components/site/WatchedButton";
import { getAllCharacters, getCharacter, getCharacterPowers, getCharacterStory } from "@/lib/data";
import { characterHero } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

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
  const description =
    titles.length > 1
      ? `All ${titles.length} Marvel movies and shows with ${name} in timeline order, from ${titles[0].title} to ${titles[titles.length - 1].title}.`
      : `${name} appears in ${titles[0].title}. See their powers, story and place in the Marvel timeline.`;
  return pageMetadata({
    title: `${name}: Movies and Shows in Order`,
    description,
    path: `/characters/${slug}`,
    image: characterHero(slug),
  });
}

const H2 = "font-display text-xl font-bold tracking-tight sm:text-2xl";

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

  return (
    <PageShell>
      <Link
        href="/characters"
        className="mb-4 inline-flex min-h-9 items-center gap-2 text-[13px] font-bold underline underline-offset-4"
      >
        <span aria-hidden>←</span> All characters
      </Link>

      <PageIntro title={name} />

      <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-4 sm:gap-x-6 md:grid-cols-[260px_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:gap-x-8">
        <div className="pt-hard relative aspect-[3/4] self-start overflow-hidden md:row-span-2">
          <SafeNeoImage
            src={characterHero(slug)}
            alt={`Portrait of ${name}`}
            fill
            sizes="(min-width: 768px) 260px, 40vw"
            className="object-cover object-[center_12%]"
            priority
          />
        </div>

        <dl className="pt-hard grid content-start gap-x-6 gap-y-3 self-start p-3 sm:grid-cols-2 sm:p-5 lg:grid-cols-3">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-[12px] text-[var(--pt-muted)]">{f.label}</dt>
              <dd className="text-[13px] font-bold leading-snug sm:text-[15px]">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="col-span-2 mt-6 space-y-6 md:col-span-1 md:col-start-2">
          {powers.length > 0 && (
            <section>
              <h2 className={`mb-2 ${H2}`}>Powers and skills</h2>
              <ul className="list-disc space-y-1 pl-5 text-sm sm:columns-2">
                {powers.map((power) => (
                  <li key={power}>{power}</li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <h2 className={`mb-3 ${H2}`}>Story</h2>
            <details className="pt-hard max-w-2xl">
              <summary className="min-h-11 cursor-pointer px-4 py-3 text-sm font-bold hover:bg-[var(--pt-lime)]/40">
                Full story and status (spoilers)
              </summary>
              <div className="space-y-3 border-t-2 border-[var(--pt-ink)] p-4 text-sm leading-relaxed">
                <p>{story}</p>
                <p>
                  <span className="font-bold">Status:</span> {status.charAt(0) + status.slice(1).toLowerCase()}
                </p>
              </div>
            </details>
          </section>
        </div>
      </div>

      <section className="mt-12">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 className={H2}>{name}&apos;s movies and shows in order</h2>
          <AppearanceProgress slugs={titles.filter((t) => t.released).map((t) => t.slug)} />
        </div>
        <TitleGrid>
          {titles.map((t, i) => (
            <TitleCard key={t.slug} item={t} badge={i + 1}>
              {t.released && <WatchedButton slug={t.slug} title={t.title} className="w-full justify-center px-1" />}
            </TitleCard>
          ))}
        </TitleGrid>
      </section>

      <RelatedCharacters slug={slug} />
    </PageShell>
  );
}
