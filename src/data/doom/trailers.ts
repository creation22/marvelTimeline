/**
 * Official trailers only. Each quote and scene was checked against at least two published reports on 2026-12-13,
 * and the three videos were confirmed to be on Marvel Entertainment's own YouTube channel.
 */
interface Source {
  label: string;
  href: string;
}

export interface Trailer {
  name: string;
  /** Finishes the link text "Watch ..." */
  watchLabel: string;
  /** ISO date it went online in the US. */
  date: string;
  length: string;
  href: string;
  quote: string;
  context: string;
  sources: Source[];
}

const CREDITS: Source = {
  label: "The Credits",
  href: "https://www.motionpictures.org/2026/08/robert-downey-jr-s-dr-doom-finally-speaks-in-new-avengers-doomsday-trailer/",
};
const VARIETY: Source = {
  label: "Variety",
  href: "https://au.variety.com/2026/film/global/avengers-doomsday-trailer-d23-39418/",
};
const TECHRADAR: Source = {
  label: "TechRadar",
  href: "https://www.techradar.com/news/live/avengers-doomsday-official-trailer-breakdown",
};

export const OFFICIAL_TRAILER: Trailer = {
  name: "Official trailer",
  watchLabel: "the official trailer",
  date: "2026-07-20",
  length: "2:26",
  href: "https://www.youtube.com/watch?v=irVNGjRFZGk",
  quote:
    "Something\u2019s coming. Something we may not be able to deter. Before this day is done, we shall be faced with an unthinkable decision.",
  context: "His voice opens the trailer.",
  sources: [
    TECHRADAR,
    {
      label: "GamesRadar",
      href: "https://www.gamesradar.com/entertainment/marvel-movies/avengers-doomsday-trailer-breakdown-marvel-mcu/",
    },
  ],
};

export const SPECIAL_LOOK: Trailer = {
  name: "Special Look",
  watchLabel: "the Special Look",
  date: "2026-08-14",
  length: "2:10",
  href: "https://www.youtube.com/watch?v=X1aFkAkFASk",
  quote: "All of you have lived stolen lives. But now you must give them back.",
  context: "He says it to the heroes. The final trailer uses this line again.",
  sources: [
    CREDITS,
    {
      label: "ClutchPoints",
      href: "https://clutchpoints.com/entertainment/avengers-news-final-doomsday-trailer-fills-gaps-after-endgame",
    },
  ],
};

/** Also from the Special Look. Kept as two lines because each is set at its own size. */
export const HELL_LINE = {
  lines: ["Hell answers to me.", "For I am Doom."],
  context: "Special Look, 14 August 2026. Thor has just told Doom that he will beg for hell. This is the reply.",
  sources: [
    { label: "Consequence", href: "https://consequence.net/2026/08/avengers-doomsday-trailer-d23-doctor-doom/" },
    VARIETY,
  ],
};

export const FINAL_TRAILER: Trailer = {
  name: "Final trailer",
  watchLabel: "the final trailer",
  date: "2026-11-23",
  length: "3:16",
  href: "https://www.youtube.com/watch?v=Wb8Tq_HD4E8",
  quote: "Let\u2019s get started.",
  context: "Then the Sentinels rise, and the heroes stand together to face them.",
  sources: [
    {
      label: "ABC30",
      href: "https://abc30.com/post/avengers-doomsday-final-trailer-reveals-steve-rogers-son-cyclops-iconic-men-line-epic-marvel-team/20070629/",
    },
    {
      label: "Gizmodo",
      href: "https://gizmodo.com/everything-we-noticed-in-the-final-trailer-for-avengers-doomsday-2000843986",
    },
  ],
};

export interface Scene {
  title: string;
  text: string;
  sources: Source[];
}

export const SCENES: Scene[] = [
  {
    title: "He stops Stormbreaker with two fingers",
    text: "Thor swings the axe that once cut into Thanos. Doom holds the blade still.",
    sources: [TECHRADAR, { label: "Den of Geek", href: "https://www.denofgeek.com/movies/avengers-doomsday-trailer-breakdown-doctor-doom-x-men-captain-america-returns/" }],
  },
  {
    title: "He blasts Thor away with green energy",
    text: "The Special Look shows more of the same fight. One green beam sends Thor flying.",
    sources: [
      VARIETY,
      {
        label: "Hypebeast",
        href: "https://hypebeast.com/2026/8/disney-d23-mcu-robert-downey-jr-doctor-doom-unleashes-sentinels-explosive-new-avengers-doomsday-trailer-chris-evans-pedro-pascal-chris-hemsworth",
      },
    ],
  },
  {
    title: "He raises an army of Sentinels",
    text: "Sentinels are the giant robots that hunt mutants in the X-Men films. Here they rise when Doom calls them.",
    sources: [CREDITS, VARIETY],
  },
  {
    title: "He sits on a throne",
    text: "The Special Look opens on it, while Sue Storm talks about the man he used to be. ScreenRant calls it his Latverian throne.",
    sources: [
      { label: "ScreenRant", href: "https://screenrant.com/avengers-doomsday-trailers-released-watch-now/" },
      {
        label: "VGTimes",
        href: "https://vgtimes.com/movies-and-tv-series/164261-marvel-releases-a-new-special-look-at-avengers-doomsday-ahead-of-december-18-premiere.html",
      },
    ],
  },
  {
    title: "Three masked figures stand with him",
    text: "You see them in the final trailer. Marvel calls them the Latverian Witches. The trailers do not show who is under the masks.",
    sources: [
      {
        label: "Gizmodo",
        href: "https://gizmodo.com/everything-we-noticed-in-the-final-trailer-for-avengers-doomsday-2000843986",
      },
      { label: "High On Films", href: "https://www.highonfilms.com/avengers-doomsday-trailer-doctor-doom-major-mystery-revealed/" },
      { label: "Dark Horizons", href: "https://www.darkhorizons.com/avengers-doomsday-poster-teases-witches/" },
    ],
  },
];
