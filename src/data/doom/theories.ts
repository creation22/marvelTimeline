/** Fan theories only. Every entry needs a published or on-screen basis. No leaks, insiders or early screenings. */

export interface TheorySource {
  label: string;
  href: string;
}

export interface Claim {
  idea: string;
  detail: string;
  why: string[];
  against: string[];
  sources: TheorySource[];
}

export interface WantTheory extends Claim {
  id: string;
  title: string;
  /** Titles whose endings or credit scenes this entry gives away. */
  spoils: string;
}

const INVERSE_FAMILY = {
  label: "Inverse, 17 Aug 2026",
  href: "https://www.inverse.com/entertainment/mcu-doom-origin-reboot-theory-steve-rogers",
};
const SYFY_TRAILER = {
  label: "SYFY Wire, 17 Aug 2026",
  href: "https://www.syfy.com/syfy-wire/new-avengers-doomsday-footage-hints-at-doctor-doom-motivation",
};
const TOMS_GUIDE = {
  label: "Tom's Guide, 11 Jun 2026",
  href: "https://www.yahoo.com/entertainment/movies/articles/5-best-avengers-doomsday-theories-073000234.html",
};
const SCREENRANT_FRANKLIN = {
  label: "ScreenRant, 10 Aug 2025",
  href: "https://screenrant.com/avengers-doomsday-doctor-doom-franklin-richards-theories/",
};
const FIRST_STEPS_SCENE = {
  label: "The scene, SlashFilm",
  href: "https://www.slashfilm.com/1920492/the-fantastic-four-first-steps-post-credits-scenes-explained",
};
const TRAILER_SHOTS = {
  label: "Trailer shots, Laughing Place",
  href: "https://www.laughingplace.com/entertainment/breaking-down-the-avengers-doomsday-sdcc-trailer/",
};
const EMPIRE_QUOTES = {
  label: "Empire quotes, via ComicBookMovie, 12 Nov 2026",
  href: "https://comicbookmovie.com/avengers/avengers-doomsday/avengers-doomsday-filmmakers-reveal-doctor-dooms-tragic-past-and-confirm-whether-hes-a-tony-stark-variant-a230962",
};

export const FACE_CLAIMS: Claim[] = [
  {
    idea: "He is inside Tony's body",
    detail: "Doom moved his own mind into Tony Stark's body, to stop Tony's universe from falling apart.",
    why: [
      "Deadpool & Wolverine says a universe can depend on one person, its anchor being. Fans think Tony was that person for the main Marvel universe.",
      "Doom has done it in print. In What If? Iron Man: Demon in an Armor (2010) he swaps minds with Tony.",
    ],
    against: [
      "Marvel has never said that Tony was an anchor being. Asked about it, Kevin Feige did not say yes or no.",
    ],
    sources: [
      TOMS_GUIDE,
      {
        label: "The comic, SlashFilm",
        href: "https://www.slashfilm.com/2110828/tony-stark-doctor-doom-marvel-comics-infamous-iron-man/",
      },
      {
        label: "Feige's answer, Inverse, 18 Mar 2025",
        href: "https://www.inverse.com/entertainment/avengers-doomsday-tony-stark-doctor-doom-anchor-being-theory",
      },
    ],
  },
  {
    idea: "He is the boy the Starks never adopted",
    detail:
      "In one universe, the Starks adopt a baby from Latveria and he grows up as Tony. In another, the same baby stays home and becomes Doom.",
    why: [
      "In the comics, Tony really is adopted. Howard and Maria Stark had another son, Arno.",
      "Fans also point to Iron Man 2, where Howard calls Tony his greatest creation.",
    ],
    against: [
      "This would make Doom another version of Tony. Asked if he is one, Feige said: “The answer is no. He's Victor Von Doom.”",
    ],
    sources: [
      {
        label: "JustWatch, 19 Feb 2026",
        href: "https://guides.justwatch.com/uk/adoption-theory-why-robert-downey-jr-back-avengers-doomsday",
      },
      { label: "The comics, Wikipedia", href: "https://en.wikipedia.org/wiki/Howard_Stark" },
      EMPIRE_QUOTES,
    ],
  },
  {
    idea: "They only look alike",
    detail: "Two men from two universes share a face, and that is all there is to it.",
    why: [
      "It has happened before. Chris Evans plays both Steve Rogers and Johnny Storm. Feige used that same example when he said Doom is not Tony.",
    ],
    against: [
      "Joe Russo was asked why they look the same. He said: “It will all make sense when you watch the movies.” That sounds like there is a reason.",
    ],
    sources: [
      EMPIRE_QUOTES,
      {
        label: "Joe Russo, via GamesRadar",
        href: "https://www.gamesradar.com/entertainment/marvel-movies/doctor-doom-and-tony-stark-looking-the-same-will-all-make-sense-when-you-see-avengers-doomsday-says-joe-russo/",
      },
    ],
  },
];

export const CHILD_QUOTE = {
  text: "Everything he loved was taken from him.",
  by: "Sue Storm, about Victor, in the Avengers: Doomsday trailer",
};

export const CHILD_CLAIM: Claim = {
  idea: "His wife and son died in an incursion",
  detail: "An incursion is when two universes crash into each other. Fans think one of them took his family.",
  why: [
    "The loss itself is real. Director Joe Russo said: “He has lost a child.”",
    "While Sue speaks in the trailer, Doom looks up at a tapestry of a woman and a child.",
  ],
  against: [
    "Marvel has not said how the child died.",
    "The tapestry may show Doom himself as a boy, with his mother. In the comics, losing her is what starts his story.",
  ],
  sources: [EMPIRE_QUOTES, SYFY_TRAILER, INVERSE_FAMILY],
};

export const UNIVERSE_CLAIMS: [Claim, Claim] = [
  {
    idea: "It is gone, and he blames the Avengers",
    detail: "The time travel in Avengers: Endgame set off the incursion that ended his world.",
    why: [
      "In the trailer Doom tells the heroes they have “lived stolen lives” and must give them back.",
      "Reed stands in the wreckage and asks him: “Victor, did you do this?”",
    ],
    against: [
      "Nothing on screen shows how their trip could have reached his world. Inverse says the idea needs “a lot of finagling” to work.",
    ],
    sources: [INVERSE_FAMILY, TRAILER_SHOTS],
  },
  {
    idea: "It survived, and the Fantastic Four live in it",
    detail: "Doom comes from Earth-828, the same world as Reed and Sue, so his home was not destroyed.",
    why: [
      "In The Fantastic Four: First Steps, Sue speaks to a room of world leaders. The seat marked Latveria is empty.",
      "In the trailer Sue talks about Victor like someone she knew before. She says he used to be kind.",
    ],
    against: [
      "An empty seat only proves that the country is there. It does not prove that this Doom rules it.",
      "We found no Marvel statement that names his universe.",
    ],
    sources: [
      {
        label: "SlashFilm, 26 Jul 2025",
        href: "https://www.slashfilm.com/1922928/doctor-doom-easter-egg-the-fantastic-four-first-steps-explained",
      },
      TRAILER_SHOTS,
    ],
  },
];

export const SCAR_CLAIM: Claim & { spoils: string } = {
  idea: "A child gave him that face",
  detail:
    "Doom was scarred, as he is in the comics. He got Franklin Richards to heal him, and the new face was Tony Stark's.",
  spoils: "The Fantastic Four: First Steps",
  why: [
    "At the end of First Steps, baby Franklin brings his mother back to life.",
    "In the credit scene he is four. He reaches for the face of a visitor in a green cloak, who has a metal mask with him.",
    "In the comic Secret Wars (2015), Franklin's father Reed heals Doom's face.",
  ],
  against: [
    "The scene never shows the visitor's face, so we do not know if there are any scars.",
    "Nothing explains why Franklin would choose Tony Stark. He has never met him on screen.",
  ],
  sources: [
    TOMS_GUIDE,
    FIRST_STEPS_SCENE,
    { label: "The comic, Book Riot", href: "https://bookriot.com/beginning-doom-secret-wars-hubris/" },
  ],
};

export const WANT_THEORIES: WantTheory[] = [
  {
    id: "franklin",
    title: "Franklin's power",
    spoils: "The Fantastic Four: First Steps",
    idea: "He needs a child who can change reality",
    detail: "Doom wants Franklin to build him a new world. Or he holds Franklin so that Reed has to help him.",
    why: [
      "Galactus wanted Franklin for his power, and Franklin then brought Sue back to life. In the credit scene Doom is alone with him.",
      "In the comics, Franklin can make whole universes.",
    ],
    against: [
      "The boy is calm in that scene, and we do not see Doom take him. In the trailer, Franklin is in Johnny Storm's arms.",
    ],
    sources: [SCREENRANT_FRANKLIN, FIRST_STEPS_SCENE, TRAILER_SHOTS],
  },
  {
    id: "wanda",
    title: "Wanda's magic and Battleworld",
    spoils: "VisionQuest",
    idea: "Her magic will build his new world",
    detail: "Battleworld is a planet that Doom rules in the comics, made from pieces of dead universes.",
    why: [
      "In the last scene of VisionQuest he wakes Wanda and says: “Your powers will be mine.”",
      "In WandaVision she turned a whole town into her own world.",
      "In the comic The Children's Crusade, Doom does take her powers for himself.",
    ],
    against: [
      "He does not say what he wants her powers for.",
      "In the comics he builds Battleworld with the power of the Beyonders, not with Wanda's.",
    ],
    sources: [
      {
        label: "The Direct, 16 Nov 2026",
        href: "https://thedirect.com/article/avengers-doomsday-doctor-doom-scarlet-witch-battleworld",
      },
      {
        label: "The scene, Mary & Blake",
        href: "https://maryandblake.com/visionquest-wanda-doctor-doom-ending-explained/",
      },
      { label: "The Children's Crusade", href: "https://en.wikipedia.org/wiki/Avengers:_The_Children%27s_Crusade" },
      { label: "Secret Wars (2015)", href: "https://en.wikipedia.org/wiki/Secret_Wars_(2015_comic_book)" },
    ],
  },
  {
    id: "collecting",
    title: "A collection of powers",
    spoils: "Avengers: Endgame Encore and VisionQuest",
    idea: "He is taking heroes one by one",
    detail: "Doom gathers the strongest people he can find, so that he can rule whatever is left of the multiverse.",
    why: [
      "In Endgame Encore he tells Bruce Banner that he is there to “collect” him. In VisionQuest he goes to Wanda.",
      "The round clasps on his cloak look like the symbols of Captain Marvel and Thor. Some fans call them trophies.",
      "In the comic Secret Wars (1984) he steals the Beyonder's power.",
    ],
    against: [
      "Marvel has not said why he wants Banner. 9to5Marvel calls the idea its “best reading of the comics”, not a fact.",
      "The clasps are only a guess from costume photos and trailer shots.",
    ],
    sources: [
      {
        label: "9to5Marvel, 31 Oct 2026",
        href: "https://www.9to5marvel.com/why-is-doctor-doom-collecting-heroes-avengers-doomsday/",
      },
      { label: "Endgame Encore, Wikipedia", href: "https://en.wikipedia.org/wiki/Avengers:_Endgame_Encore" },
      {
        label: "The clasps, SYFY Wire, 20 Aug 2026",
        href: "https://www.syfy.com/syfy-wire/doctor-doom-cloak-fasteners-in-avengers-doomsday-explored",
      },
      { label: "Secret Wars (1984)", href: "https://en.wikipedia.org/wiki/Secret_Wars" },
    ],
  },
  {
    id: "stolen-lives",
    title: "Steve Rogers and the “stolen lives”",
    spoils: "Avengers: Endgame and Endgame Encore",
    idea: "Steve took a life that was not his",
    detail:
      "Steve stayed in the past with Peggy. Fans think this broke the multiverse, and that Doom wants him to pay for it.",
    why: [
      "The trailers show Steve as a father while Doom talks about “stolen lives”.",
      "Endgame Encore adds a visit from Loki to Steve and Peggy. Director Anthony Russo said of that moment: “That's where Doomsday is born.”",
    ],
    against: [
      "Doom says “all of you”, not only Steve. Another theory says he means everyone the Avengers brought back after Thanos.",
      "The directors and the writers of Endgame did not agree on whether Steve made a new timeline at all.",
    ],
    sources: [
      {
        label: "LADbible, 9 Dec 2026",
        href: "https://www.ladbible.com/entertainment/film/avengers-doomsday-rumours-theories-611847-20261209",
      },
      {
        label: "Anthony Russo, via Nerdist, 25 Sep 2026",
        href: "https://nerdist.com/article/steve-rogers-going-back-in-time-causes-avengers-doomsday-anthony-russo/",
      },
      {
        label: "The other theory, SuperHeroHype, 30 Jul 2026",
        href: "https://www.superherohype.com/news/682692-avengers-doomsday-doctor-doom-theory-steve-child",
      },
      {
        label: "The timeline, SlashFilm, 15 Feb 2021",
        href: "https://www.slashfilm.com/avengers-endgame-timeline-steve-rogers",
      },
    ],
  },
];

export const CLOSED_THEORIES: { idea: string; answer: string; source: TheorySource }[] = [
  {
    idea: "He is a Tony Stark from another universe",
    answer: "Kevin Feige said no in November 2026.",
    source: EMPIRE_QUOTES,
  },
  {
    idea: "Downey is a decoy, and another actor is the real Victor",
    answer: "Joe Russo in December 2026: “Robert Downey is the only Victor von Doom in the film.”",
    source: {
      label: "Gizmodo, 8 Dec 2026",
      href: "https://gizmodo.com/we-now-have-one-fact-about-doctor-doom-in-avengers-doomsday-2000850038",
    },
  },
];
