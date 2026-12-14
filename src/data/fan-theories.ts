import { CONTACT_EMAIL } from "@/lib/site";

/**
 * Everything on /fan-theories.
 *
 * Take theories through a Google Form: paste its share link into THEORY_FORM_URL.
 * While it is empty, the button opens an email to us instead, so it always works.
 *
 * Publish a reader's theory: add an entry at the top of READER_THEORIES, then update
 * the "/fan-theories" date in src/app/sitemap.ts. Example:
 *   {
 *     slug: "wong-knew-all-along",
 *     title: "Wong knew all along",
 *     by: "Priya",
 *     titles: ["doctor-strange"],
 *     text: ["One short paragraph per line.", "A second paragraph, if it needs one."],
 *     spoils: "Avengers: Doomsday", // optional, keeps the text closed until it is opened
 *   }
 * `by` is the name they asked us to show. Never publish an email address or a full name
 * they did not offer. `titles` are slugs from src/data/catalog.ts; the first one gives the poster.
 */
export const THEORY_FORM_URL: string = "";

const EMAIL_BODY = `The name to show with my theory:

Which movies or shows it is about:

My theory:

Why I think so:
`;

export const SUBMIT_BY_FORM = THEORY_FORM_URL !== "";
export const SUBMIT_URL =
  THEORY_FORM_URL ||
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("My Marvel fan theory")}&body=${encodeURIComponent(EMAIL_BODY)}`;

interface Theory {
  /** Used in the link to this theory: /fan-theories#slug */
  slug: string;
  title: string;
  titles: [string, ...string[]];
  text: string[];
}

export interface ReaderTheory extends Theory {
  by: string;
  spoils?: string;
}

export interface KnownTheory extends Theory {
  /** What happened to it, or what speaks against it. */
  answer: string;
  sources: { label: string; href: string }[];
}

/** Sent in by readers. Newest first. */
export const READER_THEORIES: ReaderTheory[] = [];

/** Well-known theories with a published source. Check the source before adding one. */
export const KNOWN_THEORIES: { title: string; color: string; answerLabel: string; theories: KnownTheory[] }[] = [
  {
    title: "Still open",
    color: "#ffd400",
    answerLabel: "What we know",
    theories: [
      {
        slug: "eternals-made-the-ten-rings",
        title: "The Eternals made the Ten Rings",
        titles: ["shang-chi", "eternals"],
        text: [
          "Phastos builds rings for the Uni-Mind in Eternals, and they look a lot like the ones Wenwu found. The Ten Rings could be an early version.",
          "There are also ten Eternals and ten rings.",
        ],
        answer:
          "Shang-Chi never says who made them. Its credit scene only tells us that they are very old and are sending a signal to someone.",
        sources: [
          { label: "Looper, 9 Nov 2021", href: "https://www.looper.com/655780/were-shang-chis-ten-rings-made-by-eternals" },
          {
            label: "ComicBook.com, 4 Sep 2025",
            href: "https://comicbook.com/movies/news/shang-chi-ten-rings-origins-mystery-avengers-doomsday-explained/",
          },
        ],
      },
      {
        slug: "next-phase-on-battleworld",
        title: "The next phase takes place on Doom's Battleworld",
        titles: ["avengers-doomsday"],
        text: [
          "Doom becomes a god in Avengers: Secret Wars, builds a new world and wipes everyone's memory. The films after it look like a fresh start, but the heroes slowly notice that something is off.",
          "Reddit user Ozymandiiass posted this one. Battleworld comes from the 2015 Secret Wars comic.",
        ],
        answer:
          "Kevin Feige calls Secret Wars a reset, not a reboot: “Reset, singular timeline — we're thinking along those lines.” He has not said how it happens.",
        sources: [
          {
            label: "CinemaBlend, 2 Sep 2025",
            href: "https://www.cinemablend.com/superheroes/marvel-cinematic-universe/marvel-fan-theory-makes-bold-claim-how-mcu-will-reboot-after-secret-wars",
          },
          {
            label: "Feige's words, ComicBook.com, 20 Jul 2025",
            href: "https://comicbook.com/movies/news/marvel-avengers-secret-wars-reset-mcu-reboot-kevin-feige",
          },
        ],
      },
    ],
  },
  {
    title: "Came true",
    color: "#c8ff00",
    answerLabel: "How we know",
    theories: [
      {
        slug: "peter-parker-in-iron-man-2",
        title: "The boy in the Iron Man mask is Peter Parker",
        titles: ["iron-man-2", "spider-man-homecoming"],
        text: [
          "At the Stark Expo in Iron Man 2, a small boy in an Iron Man mask stands up to a drone. Iron Man lands behind him and saves him. Fans said the boy was a young Peter Parker.",
        ],
        answer:
          "Tom Holland confirmed it in June 2017, after talking to Kevin Feige: “I can confirm that, that is Peter Parker.”",
        sources: [
          {
            label: "HuffPost, 26 Jun 2017",
            href: "https://huffingtonpost.co.uk/entry/tom-holland-officially-confirms-spider-man-was-in-iron-man-2_n_59508ea4e4b0da2c731c7080",
          },
        ],
      },
      {
        slug: "stan-lee-is-one-man",
        title: "Stan Lee plays the same man in every film",
        titles: ["guardians-of-the-galaxy-vol-2"],
        text: [
          "A museum guard, a bartender, a delivery man. Fans said all of Stan Lee's cameos were one person, and that he was Uatu the Watcher.",
        ],
        answer:
          "Half right. Guardians Vol. 2 shows him telling the Watchers about his time as a delivery man, and Feige said he is “this same character who's popped up in all these films”. He talks to the Watchers, but he is not one of them.",
        sources: [
          {
            label: "Flickering Myth, 29 Apr 2017",
            href: "https://www.flickeringmyth.com/kevin-feige-confirms-fan-theory-about-stan-lee-and-his-marvel-cameos/",
          },
        ],
      },
    ],
  },
  {
    title: "Ruled out",
    color: "#e11d2e",
    answerLabel: "Why not",
    theories: [
      {
        slug: "stones-spell-thanos",
        title: "The Infinity Stones spell THANOS",
        titles: ["avengers-infinity-war", "thor-ragnarok"],
        text: [
          "Tesseract, Aether, Necklace, Orb, Scepter. Only the H was missing, so many fans were sure that Heimdall had the Soul Stone.",
        ],
        answer:
          "The Soul Stone was on the planet Vormir. Writer Stephen McFeely said of the spelling idea: “That seems fairly random.”",
        sources: [
          {
            label: "ComicBook.com, 29 Apr 2018",
            href: "https://comicbook.com/marvel/news/avengers-infinity-war-thanos-soul-stone-theory-debunked/",
          },
        ],
      },
      {
        slug: "ant-man-inside-thanos",
        title: "Ant-Man beats Thanos from the inside",
        titles: ["avengers-endgame", "ant-man"],
        text: ["Ant-Man shrinks, gets inside Thanos by the back way, and grows. The internet asked for this one for a year."],
        answer:
          "Endgame writer Christopher Markus said Thanos is too tough: “Thanos could take a punch from the Hulk, we've seen that.” Ant-Man would be the one who gets crushed.",
        sources: [
          {
            label: "SlashFilm, 7 Jun 2019",
            href: "https://www.slashfilm.com/566947/ant-man-attacking-thanos-butt-debunked/",
          },
        ],
      },
    ],
  },
];
