import type { CatalogItem } from "@/data/catalog";
import { CHARACTER_CAMEOS } from "@/data/character-appearances";
import { getTitleInfo } from "@/components/movies/title-info";
import { getAllCharacters, getCharacter, getCharacterAppearances, getTimelineItems } from "@/lib/data";

const MAX_RELATED = 6;

/** Own crops: Mantis hides leftover poster lettering at the top, Okoye keeps her whole face in frame. */
const PORTRAIT_CROPS: Record<string, string> = {
  mantis: "origin-bottom scale-110",
  okoye: "object-[85%_center]",
};

export function portraitCrop(slug: string): string {
  return PORTRAIT_CROPS[slug] ?? "object-[center_12%]";
}

/** Seen only in a film's longer 2026 cut, not the one most people know (see character-appearances.ts). */
const LONGER_CUT_ONLY: Record<string, string> = {
  "doctor-doom": "avengers-endgame",
  mobius: "avengers-endgame",
  "stephen-strange": "spider-man-brand-new-day",
  wong: "spider-man-brand-new-day",
};

/** "2012" → "set in 2012", "Outside time" → "set outside time". */
function settingText(timelineDate: string): string {
  const text = timelineDate.charAt(0).toLowerCase() + timelineDate.slice(1);
  return /^(about|outside)/.test(text) ? `set ${text}` : `set in ${text}`;
}

/** A character's titles, always in timeline order whatever order the data lists them in. */
export function getAppearances(slug: string): CatalogItem[] {
  const own = new Set(getCharacterAppearances(slug).map((item) => item.slug));
  return getTimelineItems().filter((item) => own.has(item.slug));
}

/** The name, plus the real name when two characters share it (Steve Rogers and Sam Wilson). */
export function uniqueName(slug: string): string {
  const character = getCharacter(slug);
  if (!character) return "";
  const shared = getAllCharacters().some((c) => c.slug !== slug && c.name === character.name);
  return shared && character.realName ? `${character.name} (${character.realName})` : character.name;
}

export function getAppearanceCards(slug: string) {
  const cameos = new Set(CHARACTER_CAMEOS[slug]);
  return getAppearances(slug).map((item) => {
    const info = getTitleInfo(item.slug);
    const type = item.mediaType === "MOVIE" ? "Film" : item.mediaType === "SERIES" ? "Series" : "Special";
    const released = info?.released ?? true;
    return {
      slug: item.slug,
      title: info?.title ?? item.title,
      released,
      meta: [
        type,
        released ? settingText(item.timelineDate) : "not out yet",
        LONGER_CUT_ONLY[slug] === item.slug
          ? "only in the longer 2026 cut"
          : cameos.has(item.slug) && "small\u00a0role",
      ]
        .filter(Boolean)
        .join(", "),
    };
  });
}

/** Characters who share the most titles. On a tie, the one with fewer titles overall is the closer match. */
export function getRelatedCharacters(slug: string) {
  const own = new Set(getAppearances(slug).map((item) => item.slug));
  return getAllCharacters()
    .filter((c) => c.slug !== slug)
    .map((c) => {
      const titles = getAppearances(c.slug);
      return {
        slug: c.slug,
        name: uniqueName(c.slug),
        shared: titles.filter((item) => own.has(item.slug)).length,
        total: titles.length,
      };
    })
    .filter((c) => c.shared > 0)
    .sort((a, b) => b.shared - a.shared || a.total - b.total)
    .slice(0, MAX_RELATED);
}
