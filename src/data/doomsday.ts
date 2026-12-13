/** Facts checked 2026-12-13 against press reports and search extracts; marvel.com and disneyplus.com could not be opened directly. */

export const RELEASE_DATES: { date: string; places: string }[] = [
  { date: "16 December 2026", places: "the United Kingdom, France, Germany, Italy, the UAE, China and South Korea" },
  { date: "17 December 2026", places: "India, Australia and New Zealand" },
  { date: "18 December 2026", places: "the United States and Japan" },
];

export interface ShortListItem {
  when: string;
  title: string;
  /** Title to search for on Disney+ */
  search: string;
  /** Catalog entries this covers; Loki is one per season. */
  entries: { slug: string; label?: string }[];
  why: string;
}

export const SHORT_LIST: ShortListItem[] = [
  {
    when: "One evening",
    title: "Avengers Endgame: Encore",
    search: "Avengers: Endgame Encore",
    entries: [{ slug: "avengers-endgame" }],
    why: "Joe Russo called seeing Endgame again \u201crequired viewing\u201d for the story in Doomsday. Encore is the 2026 cut, with about four extra minutes.",
  },
  {
    when: "The rest of a weekend",
    title: "Loki, seasons 1 and 2",
    search: "Loki",
    entries: [
      { slug: "loki-s1", label: "Season 1" },
      { slug: "loki-s2", label: "Season 2" },
    ],
    why: "The only other title Russo named, and the show that explains how the multiverse works. Tom Hiddleston is in the Doomsday cast.",
  },
  {
    when: "One more evening",
    title: "The Fantastic Four: First Steps",
    search: "The Fantastic Four: First Steps",
    entries: [{ slug: "fantastic-four-first-steps" }],
    why: "Introduces the team. All four are in the Doomsday cast, and Doctor Doom is their best known enemy in the comics.",
  },
  {
    when: "One more evening",
    title: "Thunderbolts*",
    search: "Thunderbolts*",
    entries: [{ slug: "thunderbolts" }],
    why: "Yelena, Bucky, Red Guardian, Ghost, John Walker and Bob are all in the Doomsday cast. This is where they become a team.",
  },
];

export interface CollectionItem {
  /** Place in the Disney+ list. Loki is one place but two entries here. */
  position: number;
  title: string;
  meta: string;
  /** Missing when we have no page or poster for the title. */
  slug?: string;
}

/** The Disney+ "Countdown to Avengers: Doomsday" collection, in its order. */
export const DISNEY_COLLECTION: CollectionItem[] = [
  { position: 1, title: "X-Men", meta: "2000 \u00b7 Film" },
  { position: 2, title: "X2: X-Men United", meta: "2003 \u00b7 Film" },
  { position: 3, title: "Captain America: The First Avenger", meta: "2011 \u00b7 Film", slug: "captain-america-the-first-avenger" },
  { position: 4, title: "The Avengers", meta: "2012 \u00b7 Film", slug: "the-avengers" },
  { position: 5, title: "Avengers: Infinity War", meta: "2018 \u00b7 Film", slug: "avengers-infinity-war" },
  { position: 6, title: "Avengers Endgame: Encore", meta: "2019 film, 2026 cut", slug: "avengers-endgame" },
  { position: 7, title: "Loki: Season 1", meta: "2021 \u00b7 6 episodes", slug: "loki-s1" },
  { position: 7, title: "Loki: Season 2", meta: "2023 \u00b7 6 episodes", slug: "loki-s2" },
  { position: 8, title: "Shang-Chi and the Legend of the Ten Rings", meta: "2021 \u00b7 Film", slug: "shang-chi" },
  { position: 9, title: "Spider-Man: No Way Home", meta: "2021 \u00b7 Film", slug: "spider-man-no-way-home" },
  { position: 10, title: "Black Panther: Wakanda Forever", meta: "2022 \u00b7 Film", slug: "black-panther-wakanda-forever" },
  { position: 11, title: "Captain America: Brave New World", meta: "2025 \u00b7 Film", slug: "captain-america-brave-new-world" },
  { position: 12, title: "Deadpool & Wolverine", meta: "2024 \u00b7 Film", slug: "deadpool-wolverine" },
  { position: 13, title: "Doctor Strange in the Multiverse of Madness", meta: "2022 \u00b7 Film", slug: "doctor-strange-multiverse" },
  { position: 14, title: "Thunderbolts*", meta: "2025 \u00b7 Film", slug: "thunderbolts" },
  { position: 15, title: "The Fantastic Four: First Steps", meta: "2025 \u00b7 Film", slug: "fantastic-four-first-steps" },
];

export const DISNEY_COLLECTION_URL =
  "https://www.marvel.com/articles/movies/avengers-doomsday-what-to-watch-guide-movies-shows-disney-plus";
export const RUSSO_INTERVIEW_URL =
  "https://www.gamesradar.com/entertainment/marvel-movies/joe-russo-says-there-are-only-two-mcu-projects-you-actually-need-to-see-before-avengers-doomsday/";
