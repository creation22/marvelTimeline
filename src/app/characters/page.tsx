import type { Metadata } from "next";
import { getIntro } from "@/components/characters/character-info";
import { CharacterShowcase } from "@/components/showcase/CharacterShowcase";
import { JsonLd } from "@/components/site/JsonLd";
import {
  getAllCharacters,
  getCharacterAppearances,
  getCharacterPowers,
  getCharacterStory,
} from "@/lib/data";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "MCU Characters: Stories, Powers & Appearances",
  description:
    "Every major MCU hero and villain: a plain-English background story, their powers, and each film or series they appear in.",
  path: "/characters",
});

export default function CharactersPage() {
  const characters = getAllCharacters();
  const stories: Record<string, { intro: string; full: string }> = {};
  const powersBySlug: Record<string, string[]> = {};
  const appearancesBySlug: Record<string, ReturnType<typeof getCharacterAppearances>> = {};

  for (const c of characters) {
    const full = getCharacterStory(c.slug);
    stories[c.slug] = { intro: getIntro(c.slug), full };
    powersBySlug[c.slug] = getCharacterPowers(c.slug);
    appearancesBySlug[c.slug] = getCharacterAppearances(c.slug);
  }

  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Characters", path: "/characters" })} />
      <CharacterShowcase
        characters={characters}
        stories={stories}
        powersBySlug={powersBySlug}
        appearancesBySlug={appearancesBySlug}
      />
    </>
  );
}
