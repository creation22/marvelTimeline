import type { Metadata } from "next";
import { CharacterShowcase } from "@/components/showcase/CharacterShowcase";
import {
  getAllCharacters,
  getCharacterAppearances,
  getCharacterPowers,
  getCharacterStory,
} from "@/lib/data";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = `MCU Characters — Stories, Powers & Appearances | ${SITE_NAME}`;
const DESCRIPTION =
  "Every major MCU hero and villain: a plain-English background story, their powers, and each film or series they appear in.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // Without this the page inherits the root layout's canonical ("/") and
  // search engines treat it as a duplicate of the home page.
  alternates: { canonical: "/characters" },
  openGraph: { type: "website", url: `${SITE_URL}/characters`, title: TITLE, description: DESCRIPTION, siteName: SITE_NAME },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function CharactersPage() {
  const characters = getAllCharacters();
  const stories: Record<string, string> = {};
  const powersBySlug: Record<string, string[]> = {};
  const appearancesBySlug: Record<string, ReturnType<typeof getCharacterAppearances>> = {};

  for (const c of characters) {
    stories[c.slug] = getCharacterStory(c.slug);
    powersBySlug[c.slug] = getCharacterPowers(c.slug);
    appearancesBySlug[c.slug] = getCharacterAppearances(c.slug);
  }

  return (
    <CharacterShowcase
      characters={characters}
      stories={stories}
      powersBySlug={powersBySlug}
      appearancesBySlug={appearancesBySlug}
    />
  );
}
