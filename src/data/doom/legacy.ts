/** Credits and dates checked 2026-12-13, each against two sources. Comic years are first and last issue. */

interface Source {
  label: string;
  href: string;
}

export interface DoomComic {
  title: string;
  year: string;
  length: string;
  writer: string;
  artist: string;
  why: string;
  startHere?: boolean;
  /** Name of the reading list on /comics that already has this book */
  onSiteList?: string;
  ending?: string;
  sources: Source[];
}

export const DOOM_COMICS: DoomComic[] = [
  {
    title: "Fantastic Four #5",
    year: "1962",
    length: "1 issue",
    writer: "Stan Lee",
    artist: "Jack Kirby",
    why: "His first appearance: he takes Sue Storm hostage and sends the others back in time to steal Blackbeard’s treasure.",
    sources: [
      { label: "Marvel", href: "https://www.marvel.com/comics/issue/13255/fantastic-four-1961-5" },
      { label: "Wikipedia", href: "https://en.wikipedia.org/wiki/Doctor_Doom" },
    ],
  },
  {
    title: "Marvel Super Heroes Secret Wars",
    year: "1984 to 1985",
    length: "12 issues",
    writer: "Jim Shooter",
    artist: "Mike Zeck and Bob Layton",
    why: "A being called the Beyonder makes heroes and villains fight on a far planet, and Doom decides to take the Beyonder’s power for himself.",
    ending:
      "Doom does take the Beyonder’s power and calls himself the supreme being. He cannot control it, and he loses it all.",
    sources: [
      { label: "EBSCO", href: "https://www.ebsco.com/research-starters/literature-and-writing/secret-wars" },
      { label: "Wikipedia", href: "https://en.wikipedia.org/wiki/Secret_Wars" },
    ],
  },
  {
    title: "Doctor Strange and Doctor Doom: Triumph and Torment",
    year: "1989",
    length: "1 book",
    writer: "Roger Stern",
    artist: "Mike Mignola and Mark Badger",
    why: "Doom asks Doctor Strange to help him free his mother’s soul from Hell, which shows both his magic and the person behind the mask.",
    ending:
      "Doom seems to trade Strange\u2019s soul to Mephisto, the demon who holds his mother. She is horrified and turns her back on her son, and that is what frees her.",
    sources: [
      {
        label: "SlashFilm",
        href: "https://www.slashfilm.com/2324827/doctor-doom-doctor-strange-team-up-best-marvel-comics/",
      },
      {
        label: "ScreenRant",
        href: "https://screenrant.com/doctor-strange-saved-doctor-dooms-mom-marvel-comics/",
      },
    ],
  },
  {
    title: "Books of Doom",
    year: "2005 to 2006",
    length: "6 issues",
    writer: "Ed Brubaker",
    artist: "Pablo Raimondi",
    why: "His whole early life in one story, from a childhood in Latveria to the day he takes the country, so you need to know nothing before you open it.",
    startHere: true,
    sources: [
      { label: "Marvel", href: "https://www.marvel.com/comics/series/850/books_of_doom_2005_2006" },
      { label: "CBR", href: "https://www.cbr.com/books-of-doom-6-review/" },
    ],
  },
  {
    title: "Secret Wars",
    year: "2015 to 2016",
    length: "9 issues",
    writer: "Jonathan Hickman",
    artist: "Esad Ribić",
    why: "The multiverse has ended, and Doom rules the pieces that are left, a planet called Battleworld, as its god.",
    onSiteList: "Multiverse Saga Starters",
    ending:
      "Reed Richards beats Doom and is given the power Doom held. He starts to rebuild the multiverse, and he heals Doom’s scarred face.",
    sources: [
      {
        label: "Popverse",
        href: "https://www.thepopverse.com/comics-marvel-secret-wars-1984-2015-ending-explained-ultimate-universe-god-emperor-doom-jonathan-hickman",
      },
      { label: "Wikipedia", href: "https://en.wikipedia.org/wiki/Secret_Wars_(2015_comic_book)" },
    ],
  },
  {
    title: "Infamous Iron Man",
    year: "2016 to 2017",
    length: "12 issues",
    writer: "Brian Michael Bendis",
    artist: "Alex Maleev",
    why: "With Tony Stark in a coma, Doom takes over as Iron Man and tries to make up for his past. Read it after Secret Wars from 2015.",
    ending:
      "The demon Mephisto has been working against Doom all along, to stop him from becoming a better man. Doom and Doctor Strange beat him together.",
    sources: [
      {
        label: "SlashFilm",
        href: "https://www.slashfilm.com/1798315/marvel-combined-doctor-doom-iron-man-before-avengers-doomsday",
      },
      { label: "Wikipedia", href: "https://en.wikipedia.org/wiki/Infamous_Iron_Man" },
    ],
  },
];

export interface ScreenDoom {
  year: string;
  actor: string;
  film: string;
  note: string;
  current?: boolean;
}

/** Live-action films only, in release order. */
export const SCREEN_DOOMS: ScreenDoom[] = [
  {
    year: "1994",
    actor: "Joseph Culp",
    film: "The Fantastic Four",
    note: "Never officially released. A premiere was set for January 1994, then the film was pulled.",
  },
  {
    year: "2005",
    actor: "Julian McMahon",
    film: "Fantastic Four",
    note: "A rich company boss. A storm in space turns his body to metal and gives him electric powers.",
  },
  {
    year: "2007",
    actor: "Julian McMahon",
    film: "Fantastic Four: Rise of the Silver Surfer",
    note: "Doom comes back and goes after the Silver Surfer\u2019s board.",
  },
  {
    year: "2015",
    actor: "Toby Kebbell",
    film: "Fantastic Four",
    note: "A young programmer who is changed by a trip to another dimension and can move things with his mind.",
  },
  {
    year: "2026",
    actor: "Robert Downey Jr.",
    film: "Avengers: Doomsday",
    note: "The first Doctor Doom of the Marvel Cinematic Universe. In US cinemas 18 December 2026.",
    current: true,
  },
];

export const SCREEN_SOURCES: Source[] = [
  { label: "All four actors (Wikipedia)", href: "https://en.wikipedia.org/wiki/Doctor_Doom_in_other_media" },
  {
    label: "The 1994 film (Wikipedia)",
    href: "https://en.wikipedia.org/wiki/The_Fantastic_Four_(unreleased_film)",
  },
  {
    label: "The films compared (Comic Basics)",
    href: "https://www.comicbasics.com/every-live-action-dr-doom-ranked/",
  },
];
