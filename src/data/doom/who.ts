export interface Source {
  label: string;
  href: string;
}

export interface Appearance {
  title: string;
  /** Page on this site. Only set when the title is in the catalog. */
  slug?: string;
  /** ISO date of the US release. */
  date: string;
  where: string;
  /** Spoils the title above, so the page keeps it closed. */
  spoiler: string;
  sources: Source[];
}

export const NOT_A_VARIANT = {
  question: "Is he a version of Tony Stark?",
  quote: ["The answer is no.", "He\u2019s Victor Von Doom."],
  by: "Kevin Feige, head of Marvel Studios, to Empire",
  source: {
    label: "Yahoo, 12 November 2026",
    href: "https://www.yahoo.com/entertainment/articles/kevin-feige-says-doctor-doom-224703983.html",
  },
};

export const ACTOR = {
  name: "Robert Downey\u00a0Jr.",
  text: "He played Tony Stark, better known as Iron Man, from 2008 to 2019. Disney calls this \u201ca new role\u201d. So it is the same actor, playing a different man.",
  source: {
    label: "The Walt Disney Company, 26 March 2025",
    href: "https://thewaltdisneycompany.com/news/marvel-studios-avengers-doomsday-cast/",
  },
};

export const RUSSO_FACTS = [
  {
    heading: "His past",
    quote: "He\u2019s a father who\u2019s a victim of trauma. He has lost a child.",
    by: "Joe Russo, co-director, to Empire",
    source: {
      label: "9to5Marvel, 12 November 2026",
      href: "https://www.9to5marvel.com/doctor-doom-gothic-russo-avengers-doomsday/",
    },
  },
  {
    heading: "One Doom, not many",
    quote: "Robert Downey is the only Victor von Doom in the film.",
    by: "Joe Russo, co-director, on Avengers: Doomsday",
    source: {
      label: "Gizmodo, 8 December 2026",
      href: "https://gizmodo.com/we-now-have-one-fact-about-doctor-doom-in-avengers-doomsday-2000850038",
    },
  },
];

export const APPEARANCES: Appearance[] = [
  {
    title: "The Fantastic Four: First Steps",
    slug: "fantastic-four-first-steps",
    date: "2025-07-25",
    where: "Mid-credits scene",
    spoiler:
      "Four years after the main story, Sue Storm leaves her son Franklin alone for a moment to fetch a book. When she comes back, a man in a green cloak is with him, holding a metal mask. We do not see his face.",
    sources: [{ label: "Wikipedia: First Steps", href: "https://en.wikipedia.org/wiki/The_Fantastic_Four:_First_Steps" }],
  },
  {
    title: "Avengers Endgame: Encore",
    slug: "avengers-endgame",
    date: "2026-09-25",
    where: "New scenes in the credits of the 2026 cut",
    spoiler:
      "Bruce Banner has shut himself away in an underground military base. Doom says he is there to \u201ccollect\u201d him, and teleports him out of his cell. After the credits, the sound of hammered metal turns out to be Doom making his mask.",
    sources: [{ label: "Wikipedia: Endgame Encore", href: "https://en.wikipedia.org/wiki/Avengers:_Endgame_Encore" }],
  },
  {
    title: "VisionQuest",
    date: "2026-11-10",
    where: "Credits scene of episode 8, the finale",
    spoiler:
      "Doom finds Wanda Maximoff under the rubble of Mount Wundagore and wakes her. \u201cScarlet Witch... awaken. Your powers will be mine.\u201d She opens her eyes. Showrunner Terry Matalas has confirmed the voice is Downey\u2019s.",
    sources: [
      { label: "Mary & Blake, on the scene", href: "https://maryandblake.com/visionquest-wanda-doctor-doom-ending-explained/" },
      {
        label: "ScreenRant, on the voice",
        href: "https://screenrant.com/visionquest-finale-post-credits-scene-rdj-doctor-doom-voice-clarified-terry-matalas/",
      },
    ],
  },
  {
    title: "Spider-Man: Brand New Day",
    slug: "spider-man-brand-new-day",
    date: "2026-12-04",
    where: "New credits scene in the cinema re-release",
    spoiler:
      "Doctor Strange and Wong are at the Sanctum when a green portal opens and takes them both. Doom is not clearly seen. The scene points to him, but this one is a hint, not a full appearance.",
    sources: [
      {
        label: "Variety, 5 December 2026",
        href: "https://au.variety.com/2026/film/news/spider-man-brand-new-day-doctor-strange-doom-x-men-43252/",
      },
      {
        label: "BroBible, on the re-release",
        href: "https://brobible.com/culture/article/spider-man-brand-new-brand-new-day-post-credit-scenes/",
      },
    ],
  },
];
