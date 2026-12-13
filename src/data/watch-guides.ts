import type { CatalogItem } from "@/data/catalog";
import type { REDDIT_WATCH_ORDER_SLUGS } from "@/data/watch-order";
import { getCatalogItem, getTimelineItems } from "@/lib/data";
import { formatRuntime, getTitleDetails } from "@/lib/title-details";

type CatalogSlug = (typeof REDDIT_WATCH_ORDER_SLUGS)[number];

export interface GuideEntry {
  item: CatalogItem;
  /** One short line on the card: why it is here, or how big the role is. */
  note?: string;
}

export interface GuideSection {
  heading: string;
  entries: GuideEntry[];
}

export interface WatchGuide {
  slug: string;
  /** Short name for links and cards. */
  name: string;
  /** Page heading and browser title. */
  title: string;
  group: "start" | "story" | "character";
  /** Who the guide is for. Also the search description. */
  audience: string;
  /** What is missing on purpose, or worth knowing before you start. */
  goodToKnow?: string;
  sections: GuideSection[];
  /** Set when the guide leads into Avengers: Doomsday. */
  doomsdayNote?: string;
}

/** Remove a slug once the title is out: it then joins the lists and totals. */
const UNRELEASED: readonly string[] = ["avengers-doomsday"] satisfies CatalogSlug[];

/** A wrong slug fails the type check, and a slug missing from the catalog fails the build. */
function pick(slug: CatalogSlug, note?: string): GuideEntry {
  const item = getCatalogItem(slug);
  if (!item) throw new Error(`Watch guide title is not in the catalog: ${slug}`);
  return { item, note };
}

const released = getTimelineItems().filter((item) => !UNRELEASED.includes(item.slug));

/** Oldest first. Titles without details go last, in timeline order. */
const byRelease = [...released].sort((a, b) =>
  (getTitleDetails(a.slug)?.releaseDate ?? "9999").localeCompare(getTitleDetails(b.slug)?.releaseDate ?? "9999")
);

/** The first two have credit scenes that give away a later film. */
const TIMELINE_NOTES: Partial<Record<CatalogSlug, string>> = {
  "captain-marvel": "Save the credit scenes until after Infinity War.",
  "ant-man-and-the-wasp": "Save the credit scenes until after Infinity War.",
  "black-widow": "Set between Civil War and Infinity War.",
};

function inTimelineOrder(items: CatalogItem[]): GuideEntry[] {
  return items.map((item) => ({ item, note: TIMELINE_NOTES[item.slug as CatalogSlug] }));
}

const ORDER_HEADING = "Watch in this order";

export const WATCH_GUIDES: WatchGuide[] = [
  {
    slug: "essentials",
    name: "Essentials",
    title: "Essential Marvel Movies for Beginners",
    group: "start",
    audience:
      "For anyone new to Marvel who wants the main story without watching everything. Ten films, in the order they came out.",
    goodToKnow: "A few characters, such as Wanda and Doctor Strange, first show up in films that are not here. You can add those later.",
    sections: [
      {
        heading: ORDER_HEADING,
        entries: [
          pick("iron-man", "The first film, and still the best place to start."),
          pick("captain-america-the-first-avenger", "Meet Steve Rogers, and the Tesseract that The Avengers is about."),
          pick("the-avengers", "The team comes together for the first time."),
          pick("captain-america-the-winter-soldier", "Changes S.H.I.E.L.D. for good and brings in Sam Wilson."),
          pick("guardians-of-the-galaxy", "Opens up space and explains the Infinity Stones."),
          pick("captain-america-civil-war", "Splits the team. Black Panther and Spider-Man join the story."),
          pick("thor-ragnarok", "Sets up Thor, Loki and Hulk for Infinity War."),
          pick("black-panther", "Shows Wakanda, where part of Infinity War takes place."),
          pick("avengers-infinity-war", "Everyone against Thanos. The big one the others lead to."),
          pick("avengers-endgame", "Finishes the story that began with Iron Man."),
        ],
      },
    ],
    doomsdayNote: "Getting ready for Avengers: Doomsday?",
  },
  {
    slug: "release-order",
    name: "Release order",
    title: "Marvel Movies in Release Order",
    group: "story",
    audience:
      "For anyone who wants to watch Marvel the way it came out in cinemas and on Disney+. Good for a first watch, because surprises stay in place.",
    goodToKnow: "Covers every released film, series and special on this site. Series are placed by the date of their first episode.",
    sections: [{ heading: ORDER_HEADING, entries: byRelease.map((item) => ({ item })) }],
    doomsdayNote: "Avengers: Doomsday comes after these.",
  },
  {
    slug: "infinity-saga",
    name: "Infinity Saga",
    title: "Infinity Saga in Timeline Order",
    group: "story",
    audience:
      "For anyone who wants the full Thanos story, from the first Captain America film on. These are the 23 films of Phases One to Three, in the order the story happens.",
    goodToKnow: "First time? Release order is easier to follow. Black Widow is set in these years, but it belongs to the Multiverse Saga.",
    sections: [{ heading: ORDER_HEADING, entries: inTimelineOrder(released.filter((i) => i.phase <= 3)) }],
  },
  {
    slug: "multiverse-saga",
    name: "Multiverse Saga",
    title: "Multiverse Saga in Timeline Order",
    group: "story",
    audience:
      "For anyone who has seen Avengers: Endgame and wants to catch up. Films, series and specials from Phase Four on, in the order the story happens.",
    goodToKnow: "Watch the Infinity Saga first. Many of these pick up after Endgame.",
    sections: [{ heading: ORDER_HEADING, entries: inTimelineOrder(released.filter((i) => i.phase >= 4)) }],
    doomsdayNote: "The saga goes on in Avengers: Doomsday.",
  },
  {
    slug: "iron-man",
    name: "Iron Man",
    title: "Iron Man Movies in Order",
    group: "character",
    audience: "For Tony Stark fans. His three solo films plus the team films where he has a big part, in story order.",
    goodToKnow: "The Incredible Hulk is not on the list. Tony only has one short scene in it.",
    sections: [
      {
        heading: ORDER_HEADING,
        entries: [
          pick("iron-man"),
          pick("iron-man-2"),
          pick("the-avengers"),
          pick("iron-man-3"),
          pick("avengers-age-of-ultron"),
          pick("captain-america-civil-war"),
          pick("spider-man-homecoming", "Supporting role, as Peter's mentor."),
          pick("avengers-infinity-war"),
          pick("avengers-endgame"),
        ],
      },
    ],
  },
  {
    slug: "captain-america",
    name: "Captain America",
    title: "Captain America Movies in Order",
    group: "character",
    audience: "For anyone following the shield. Steve Rogers comes first, then Sam Wilson.",
    goodToKnow:
      "Sam is already in five of the Steve Rogers films, starting with The Winter Soldier. Short Captain America cameos in other films are left out.",
    sections: [
      {
        heading: "Steve Rogers",
        entries: [
          pick("captain-america-the-first-avenger"),
          pick("the-avengers"),
          pick("captain-america-the-winter-soldier", "Sam Wilson's first film."),
          pick("avengers-age-of-ultron"),
          pick("captain-america-civil-war"),
          pick("avengers-infinity-war"),
          pick("avengers-endgame"),
        ],
      },
      {
        heading: "Sam Wilson",
        entries: [
          pick("falcon-winter-soldier", "Picks up after Endgame."),
          pick("captain-america-brave-new-world"),
        ],
      },
    ],
    doomsdayNote: "Steve Rogers and Sam Wilson are both in Avengers: Doomsday.",
  },
  {
    slug: "thor",
    name: "Thor",
    title: "Thor Movies in Order",
    group: "character",
    audience: "For Thor fans. His four solo films plus the four Avengers films, in story order.",
    goodToKnow: "Thor also has a short scene in the credits of Doctor Strange. It leads into Ragnarok.",
    sections: [
      {
        heading: ORDER_HEADING,
        entries: [
          pick("thor"),
          pick("the-avengers"),
          pick("thor-the-dark-world"),
          pick("avengers-age-of-ultron"),
          pick("thor-ragnarok"),
          pick("avengers-infinity-war"),
          pick("avengers-endgame"),
          pick("thor-love-and-thunder"),
        ],
      },
    ],
    doomsdayNote: "Thor is back in Avengers: Doomsday.",
  },
  {
    slug: "guardians-of-the-galaxy",
    name: "Guardians of the Galaxy",
    title: "Guardians of the Galaxy Movies in Order",
    group: "character",
    audience:
      "For anyone who came for Rocket, Groot and the rest of the crew. Their three films, the holiday special and the crossovers, in story order.",
    sections: [
      {
        heading: ORDER_HEADING,
        entries: [
          pick("guardians-of-the-galaxy"),
          pick("guardians-of-the-galaxy-vol-2"),
          pick("avengers-infinity-war", "Team film. The Guardians have a big part."),
          pick("avengers-endgame", "Team film. Most of the Guardians have small roles."),
          pick("thor-love-and-thunder", "Small role, near the start."),
          pick("guardians-holiday-special"),
          pick("guardians-vol-3"),
        ],
      },
    ],
  },
  {
    slug: "spider-man",
    name: "Spider-Man",
    title: "Spider-Man Movies in Order",
    group: "character",
    audience: "For fans of Tom Holland's Peter Parker. His solo films plus the team films he is in, in story order.",
    goodToKnow:
      "The older films with Tobey Maguire and Andrew Garfield are not part of this timeline. No Way Home uses villains from them, so they are worth a watch first.",
    sections: [
      {
        heading: ORDER_HEADING,
        entries: [
          pick("captain-america-civil-war", "Supporting role. Peter's first film."),
          pick("spider-man-homecoming"),
          pick("avengers-infinity-war"),
          pick("avengers-endgame", "Small role."),
          pick("spider-man-far-from-home"),
          pick("spider-man-no-way-home"),
          pick("spider-man-brand-new-day"),
        ],
      },
    ],
  },
  {
    slug: "black-widow",
    name: "Black Widow",
    title: "Black Widow Movies in Order",
    group: "character",
    audience: "For fans of Natasha Romanoff and Yelena Belova. Natasha's films come first, then Yelena's, in story order.",
    goodToKnow: "Natasha also has a short cameo in the credits of Captain Marvel.",
    sections: [
      {
        heading: "Natasha Romanoff",
        entries: [
          pick("iron-man-2", "Supporting role. Natasha's first film."),
          pick("the-avengers"),
          pick("captain-america-the-winter-soldier"),
          pick("avengers-age-of-ultron"),
          pick("captain-america-civil-war"),
          pick("black-widow", "Yelena's first film. Save the credit scene until after Endgame."),
          pick("avengers-infinity-war"),
          pick("avengers-endgame"),
        ],
      },
      {
        heading: "Yelena Belova",
        entries: [
          pick("hawkeye", "Supporting role."),
          pick("thunderbolts"),
          pick("spider-man-brand-new-day", "Short appearance."),
        ],
      },
    ],
    doomsdayNote: "Yelena is back in Avengers: Doomsday.",
  },
  {
    slug: "loki",
    name: "Loki",
    title: "Loki Movies and Series in Order",
    group: "character",
    audience: "For Loki fans, or anyone who wants to start the Loki series without getting lost. Films first, then both seasons.",
    goodToKnow: "Short on time? Watch The Avengers, then Endgame, then the series.",
    sections: [
      {
        heading: ORDER_HEADING,
        entries: [
          pick("thor"),
          pick("the-avengers", "Loki is the main villain."),
          pick("thor-the-dark-world"),
          pick("thor-ragnarok"),
          pick("avengers-infinity-war", "Small role, at the start."),
          pick("avengers-endgame", "Small role, but the series starts from it."),
          pick("loki-s1"),
          pick("loki-s2"),
        ],
      },
    ],
    doomsdayNote: "Loki is back in Avengers: Doomsday.",
  },
];

export function getWatchGuide(slug: string) {
  return WATCH_GUIDES.find((g) => g.slug === slug);
}

export function getGuideEntries(guide: WatchGuide): GuideEntry[] {
  return guide.sections.flatMap((s) => s.entries);
}

/** "8 titles · 17h 3m". The time is left out until every title has a checked running time. */
export function getGuideSummary(guide: WatchGuide): string {
  const entries = getGuideEntries(guide);
  const count = `${entries.length} titles`;
  let minutes = 0;
  for (const { item } of entries) {
    const details = getTitleDetails(item.slug);
    if (!details) return count;
    minutes += details.runtimeMinutes;
  }
  return `${count} · ${formatRuntime(minutes)}`;
}
