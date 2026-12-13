import type { Metadata } from "next";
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

/** Characters whose first story sentence already gives away a twist. */
const SAFE_INTROS: Record<string, string> = {
  "agatha-harkness": "Agatha Harkness is an ancient witch.",
  "he-who-remains": "He Who Remains lives at the end of time.",
  killmonger: "Erik Killmonger is a former US soldier who wants the throne of Wakanda.",
  mysterio: "Quentin Beck says he is a hero from another universe.",
  "red-hulk": "Thaddeus Ross is a former general who became US president.",
};

/** The opening sentence covers who they are; endings come later in the story. */
function getIntro(slug: string, story: string): string {
  // A capital letter must follow, so "S.H.I.E.L.D. and" is not a sentence end.
  return SAFE_INTROS[slug] ?? story.split(/(?<=[.!?])\s+(?=[A-Z])/)[0];
}

export default function CharactersPage() {
  const characters = getAllCharacters();
  const stories: Record<string, { intro: string; full: string }> = {};
  const powersBySlug: Record<string, string[]> = {};
  const appearancesBySlug: Record<string, ReturnType<typeof getCharacterAppearances>> = {};

  for (const c of characters) {
    const full = getCharacterStory(c.slug);
    stories[c.slug] = { intro: getIntro(c.slug, full), full };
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
