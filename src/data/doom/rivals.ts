/**
 * The announced Avengers: Doomsday cast, checked 2026-12-13.
 * Names: the cast list on marvel.com, plus Iman Vellani (Marvel's own podcast).
 * Roles and teams: Gulf News cast guide and Nerdsnack cast list, with Wikipedia as a cross-check.
 */
interface Source {
  label: string;
  href: string;
}

export interface CastMember {
  character: string;
  alias?: string;
  actor: string;
  /** Set only when /characters/<slug> exists. */
  slug?: string;
}

export interface Team {
  name: string;
  note: string;
  members: CastMember[];
}

/** People with a page come first in each team, so the portraits stay together. */
export const TEAMS: Team[] = [
  {
    name: "Avengers",
    note: "Sam Wilson's new team, as named in Empire magazine.",
    members: [
      { character: "Sam Wilson", alias: "Captain America", actor: "Anthony Mackie", slug: "sam-wilson" },
      { character: "Thor", actor: "Chris Hemsworth", slug: "thor" },
      { character: "Scott Lang", alias: "Ant-Man", actor: "Paul Rudd", slug: "scott-lang" },
      { character: "Shang-Chi", actor: "Simu Liu", slug: "shang-chi" },
      { character: "Joaquin Torres", alias: "Falcon", actor: "Danny Ramirez" },
    ],
  },
  {
    name: "New Avengers",
    note: "The team from Thunderbolts*.",
    members: [
      { character: "Yelena Belova", actor: "Florence Pugh", slug: "yelena-belova" },
      { character: "Bucky Barnes", alias: "Winter Soldier", actor: "Sebastian Stan", slug: "bucky-barnes" },
      { character: "Alexei Shostakov", alias: "Red Guardian", actor: "David Harbour", slug: "red-guardian" },
      { character: "John Walker", alias: "U.S. Agent", actor: "Wyatt Russell", slug: "john-walker" },
      { character: "Ava Starr", alias: "Ghost", actor: "Hannah John-Kamen", slug: "ghost" },
      { character: "Bob Reynolds", alias: "Sentry", actor: "Lewis Pullman", slug: "sentry" },
    ],
  },
  {
    name: "Fantastic Four",
    note: "Reed and Doom were close friends at university.",
    members: [
      { character: "Reed Richards", alias: "Mister Fantastic", actor: "Pedro Pascal", slug: "reed-richards" },
      { character: "Sue Storm", alias: "Invisible Woman", actor: "Vanessa Kirby", slug: "sue-storm" },
      { character: "Johnny Storm", alias: "Human Torch", actor: "Joseph Quinn", slug: "johnny-storm" },
      { character: "Ben Grimm", alias: "The Thing", actor: "Ebon Moss-Bachrach", slug: "ben-grimm" },
    ],
  },
  {
    name: "X-Men",
    note: "The team from the 20th Century Fox films.",
    members: [
      { character: "Charles Xavier", alias: "Professor X", actor: "Patrick Stewart" },
      { character: "Erik Lehnsherr", alias: "Magneto", actor: "Ian McKellen" },
      { character: "Scott Summers", alias: "Cyclops", actor: "James Marsden" },
      { character: "Raven Darkhölme", alias: "Mystique", actor: "Rebecca Romijn" },
      { character: "Hank McCoy", alias: "Beast", actor: "Kelsey Grammer" },
      { character: "Kurt Wagner", alias: "Nightcrawler", actor: "Alan Cumming" },
      { character: "Remy LeBeau", alias: "Gambit", actor: "Channing Tatum" },
    ],
  },
  {
    name: "Wakanda and Talokan",
    note: "The two nations from Black Panther: Wakanda Forever.",
    members: [
      { character: "Shuri", alias: "Black Panther", actor: "Letitia Wright", slug: "shuri" },
      { character: "Namor", actor: "Tenoch Huerta Mejía", slug: "namor" },
      { character: "M'Baku", actor: "Winston Duke" },
      { character: "Namora", actor: "Mabel Cadena" },
      { character: "Attuma", actor: "Alex Livinalli" },
    ],
  },
  {
    name: "Others",
    note: "Announced, but not on one of the teams above.",
    members: [
      { character: "Steve Rogers", actor: "Chris Evans", slug: "steve-rogers" },
      { character: "Peggy Carter", actor: "Hayley Atwell", slug: "peggy-carter" },
      { character: "Loki", actor: "Tom Hiddleston", slug: "loki" },
      { character: "Cassie Lang", actor: "Kathryn Newton", slug: "cassie-lang" },
      { character: "Kate Bishop", actor: "Hailee Steinfeld", slug: "kate-bishop" },
      { character: "Kamala Khan", alias: "Ms. Marvel", actor: "Iman Vellani", slug: "kamala-khan" },
    ],
  },
];

export const ALLIES: { name: string; text: string; source: Source }[] = [
  {
    name: "The Haazareth",
    text: "Three masked witches from Latveria: Emerald, Amethyst and Heliodor. Disney says they carry out his orders without question.",
    source: { label: "Disney Parks Blog", href: "https://disneyparksblog.com/disney-experiences/avengers-doomsday-at-disney-parks/" },
  },
  {
    name: "The Sentinels",
    text: "Giant robots, built to hunt mutants in the X-Men comics. In the final trailer he brings an army of them to life.",
    source: { label: "Gizmodo", href: "https://gizmodo.com/everything-we-noticed-in-the-final-trailer-for-avengers-doomsday-2000843986" },
  },
];

/** Announced after the first list of 26 March 2025, oldest first. */
export const LATER_NAMES: { actor: string; how: string; source: Source }[] = [
  {
    actor: "Chris Evans",
    how: "The first official teaser, December 2025.",
    source: { label: "Variety", href: "https://au.variety.com/2025/film/news/chris-evans-avengers-doomsday-teaser-captain-america-31395/" },
  },
  {
    actor: "Mabel Cadena",
    how: "Seen as Namora in the fourth teaser, January 2026.",
    source: { label: "The Direct", href: "https://thedirect.com/article/avengers-doomsday-mabel-cadena-actor-cast-listing" },
  },
  {
    actor: "Kathryn Newton",
    how: "Her own video, 17 April 2026, the day after a trailer at CinemaCon showed Cassie.",
    source: { label: "TheWrap", href: "https://www.thewrap.com/creative-content/movies/kathryn-newton-avengers-doomsday-cast-cassie/" },
  },
  {
    actor: "Hayley Atwell",
    how: "Marvel's San Diego Comic-Con panel, July 2026.",
    source: { label: "ComicBook.com", href: "https://comicbook.com/movies/news/avengers-doomsday-officially-confirms-more-cast-members/" },
  },
  {
    actor: "Hailee Steinfeld",
    how: "A video on social media, 22 November 2026.",
    source: {
      label: "Comic Book Movie",
      href: "https://comicbookmovie.com/avengers/avengers-doomsday/avengers-doomsday-hailee-steinfeld-officially-announces-her-return-as-kate-bishop-a231138",
    },
  },
  {
    actor: "Iman Vellani",
    how: "The last episode of Marvel's own countdown podcast, December 2026.",
    source: { label: "SlashFilm", href: "https://www.slashfilm.com/2342229/avengers-doomsday-cast-iman-vellani-ms-marvel-new-avengers-team/" },
  },
  {
    actor: "Alex Livinalli",
    how: "Named in the cast list on Marvel's film page.",
    source: { label: "Marvel", href: "https://www.marvel.com/movies/avengers-doomsday" },
  },
];

export const CAST_SOURCES: Source[] = [
  { label: "First cast list, March 2025 (Disney)", href: "https://thewaltdisneycompany.com/news/marvel-studios-avengers-doomsday-cast/" },
  { label: "Cast list today (Marvel)", href: "https://www.marvel.com/movies/avengers-doomsday" },
  { label: "Who plays who (Gulf News)", href: "https://gulfnews.com/entertainment/avengers-doomsday-cast-guide-every-actor-and-who-they-play-across-the-x-men-fantastic-four-and-wakanda-1.500777973" },
  { label: "Sam Wilson's team (SlashFilm)", href: "https://www.slashfilm.com/2316675/marvel-sam-wilson-avengers-roster-doomsday/" },
  { label: "Reed and Doom (The Direct)", href: "https://thedirect.com/article/avengers-doomsday-robert-downey-jr-doctor-doom-pedro-pascal-reed-richards-relationship" },
];
