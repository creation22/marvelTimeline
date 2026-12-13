export type HeroSlug =
  | "tony-stark"
  | "steve-rogers"
  | "thor"
  | "bruce-banner"
  | "natasha-romanoff"
  | "clint-barton"
  | "peter-parker"
  | "wanda-maximoff";

export interface QuizAnswer {
  text: string;
  points: Partial<Record<HeroSlug, number>>;
}

export interface QuizQuestion {
  question: string;
  answers: QuizAnswer[];
}

export interface QuizHero {
  /** Character slug, also used in shared links (/quiz?r=thor) */
  slug: HeroSlug;
  name: string;
  heroName?: string;
  /** Fills the card frame, the progress slots and the score bars. Ink text has to stay readable on it. */
  color: string;
  /** One short line printed on the card */
  line: string;
  /** object-position that keeps the face in view on the card */
  focus: string;
  why: string;
  /** The hero's watch guide, or a good first title when there is no guide */
  watchLink: { href: string; label: string };
}

/**
 * Every question scores all eight heroes once: four get 2 points, four get 1.
 * Across the quiz each hero has four 2s and four 1s, which keeps the results balanced.
 */
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: "You have a free Saturday and no plans. What happens?",
    answers: [
      { text: "Fixing one small thing turns into taking the whole thing apart.", points: { "tony-stark": 2, "bruce-banner": 1 } },
      { text: "A long walk on your own, with no route in mind.", points: { "natasha-romanoff": 2, "steve-rogers": 1 } },
      { text: "You message everyone you know. Someone will be up for something.", points: { thor: 2, "peter-parker": 1 } },
      { text: "Old episodes of a show you have already seen twice.", points: { "wanda-maximoff": 2, "clint-barton": 1 } },
    ],
  },
  {
    question: "The group chat cannot agree on where to eat. What do you do?",
    answers: [
      { text: "Say you are happy with anything, and mean it.", points: { "bruce-banner": 2, thor: 1 } },
      { text: "Start a poll with too many options, then say sorry for the poll.", points: { "peter-parker": 2, "tony-stark": 1 } },
      { text: "Suggest the usual place. It has never let you down.", points: { "steve-rogers": 2, "wanda-maximoff": 1 } },
      { text: "Send one place and one time. Whoever comes, comes.", points: { "clint-barton": 2, "natasha-romanoff": 1 } },
    ],
  },
  {
    question: "A friend is moving house. How do you help?",
    answers: [
      { text: "Make the new place feel like home before they have sat down.", points: { "wanda-maximoff": 2, thor: 1 } },
      { text: "Turn up ten minutes early and stay until the last box is in.", points: { "steve-rogers": 2, "clint-barton": 1 } },
      { text: "Label the boxes and watch over anything that could break.", points: { "bruce-banner": 2, "natasha-romanoff": 1 } },
      { text: "Find a faster way to do it, then tell everyone about it.", points: { "tony-stark": 2, "peter-parker": 1 } },
    ],
  },
  {
    question: "You are at a party where you only know one person.",
    answers: [
      { text: "You end up in the kitchen, helping the host.", points: { "peter-parker": 2, "steve-rogers": 1 } },
      { text: "You have one good chat, then head home while it is still early.", points: { "clint-barton": 2, "wanda-maximoff": 1 } },
      { text: "You have met half the room before your drink is finished.", points: { thor: 2, "tony-stark": 1 } },
      { text: "You find a good spot and work out who everyone is.", points: { "natasha-romanoff": 2, "bruce-banner": 1 } },
    ],
  },
  {
    question: "The printer dies five minutes before your meeting.",
    answers: [
      { text: "You already have a spare copy. You always do.", points: { "clint-barton": 2, "steve-rogers": 1 } },
      { text: "You step away for a minute, then try again calmly.", points: { "bruce-banner": 2, "wanda-maximoff": 1 } },
      { text: "You do the meeting without the pages. Nobody notices.", points: { "natasha-romanoff": 2, thor: 1 } },
      { text: "You have the back off it before anyone finds the manual.", points: { "tony-stark": 2, "peter-parker": 1 } },
    ],
  },
  {
    question: "What are your messages usually like?",
    answers: [
      { text: "Three in a row, because you thought of something else.", points: { "peter-parker": 2, "tony-stark": 1 } },
      { text: "Rare. You would much rather call.", points: { thor: 2, "clint-barton": 1 } },
      { text: "Long ones, often late at night.", points: { "wanda-maximoff": 2, "natasha-romanoff": 1 } },
      { text: "Full sentences, checked before you send them.", points: { "steve-rogers": 2, "bruce-banner": 1 } },
    ],
  },
  {
    question: "You made a mistake at work and nobody has spotted it.",
    answers: [
      { text: "Put it right quietly and leave it there.", points: { "natasha-romanoff": 2, "clint-barton": 1 } },
      { text: "Own up straight away, even if it is awkward.", points: { "steve-rogers": 2, thor: 1 } },
      { text: "Fix it, then set something up so it cannot happen again.", points: { "tony-stark": 2, "bruce-banner": 1 } },
      { text: "Think about it all weekend, then tell everyone on Monday.", points: { "peter-parker": 2, "wanda-maximoff": 1 } },
    ],
  },
  {
    question: "What makes a good holiday?",
    answers: [
      { text: "Somewhere lively with very good food.", points: { thor: 2, "tony-stark": 1 } },
      { text: "The same place as last year. You know where everything is.", points: { "clint-barton": 2, "steve-rogers": 1 } },
      { text: "Wherever the people you miss are.", points: { "wanda-maximoff": 2, "peter-parker": 1 } },
      { text: "Somewhere quiet, with a few books and no signal.", points: { "bruce-banner": 2, "natasha-romanoff": 1 } },
    ],
  },
];

export const QUIZ_HEROES: QuizHero[] = [
  {
    slug: "tony-stark",
    color: "#ffc21a",
    line: "Fixes it before you ask.",
    focus: "50% 0%",
    name: "Tony Stark",
    heroName: "Iron Man",
    why: "You see a problem and your hands are already moving. You like things to work better than they did yesterday, and you are not shy about saying how. Under the jokes, you worry about the people you are trying to protect.",
    watchLink: { href: "/guides/iron-man", label: "Iron Man movies in order" },
  },
  {
    slug: "steve-rogers",
    color: "#5aa9ff",
    line: "Shows up early. Stays until the end.",
    focus: "50% 4%",
    name: "Steve Rogers",
    heroName: "Captain America",
    why: "People trust you because you do what you said you would do. You would rather have an awkward talk than leave something wrong. You do not need to be the loudest person in the room to be the one others follow.",
    watchLink: { href: "/guides/captain-america", label: "Captain America movies in order" },
  },
  {
    slug: "thor",
    color: "#45e3e0",
    line: "Walks in and the room gets louder.",
    focus: "50% 0%",
    name: "Thor",
    why: "You bring energy with you, and a room feels bigger when you walk in. You like good food, good company and saying what you think. When a friend needs you, you turn up in person.",
    watchLink: { href: "/guides/thor", label: "Thor movies in order" },
  },
  {
    slug: "bruce-banner",
    color: "#6edb4a",
    line: "Calm, until it really matters.",
    focus: "60% 10%",
    name: "Bruce Banner",
    heroName: "Hulk",
    why: "You think before you act, and you know when to step back for a minute. You are easy to be around and you notice what could go wrong. People should not mistake your calm for having no strong feelings.",
    watchLink: { href: "/movies/the-incredible-hulk", label: "Start with The Incredible Hulk" },
  },
  {
    slug: "natasha-romanoff",
    color: "#d5d9e2",
    line: "Knows more than they let on.",
    focus: "50% 4%",
    name: "Natasha Romanoff",
    heroName: "Black Widow",
    why: "You read a room quickly and keep most of what you learn to yourself. When a plan falls apart, you carry on as if that was the plan. Only a few people know you well, and you would do a lot for them.",
    watchLink: { href: "/guides/black-widow", label: "Black Widow movies in order" },
  },
  {
    slug: "clint-barton",
    color: "#b98cff",
    line: "Job done. Home by dinner.",
    focus: "50% 0%",
    name: "Clint Barton",
    heroName: "Hawkeye",
    why: "You are practical, prepared and hard to impress. You get the job done without a speech, and then you want to go home. The people you love come before everything else on the list.",
    watchLink: { href: "/movies/the-avengers", label: "Start with The Avengers" },
  },
  {
    slug: "peter-parker",
    color: "#ff6b5e",
    line: "Says yes first. Checks the time later.",
    focus: "50% 0%",
    name: "Peter Parker",
    heroName: "Spider-Man",
    why: "You say yes to helping before you have checked if you have time. You talk a lot when you are excited and worry a lot when you get something wrong. Both come from the same place: you really care.",
    watchLink: { href: "/guides/spider-man", label: "Spider-Man movies in order" },
  },
  {
    slug: "wanda-maximoff",
    color: "#ff5fa8",
    line: "Feels everything. Forgets nothing.",
    focus: "50% 100%",
    name: "Wanda Maximoff",
    heroName: "Scarlet Witch",
    why: "You feel things deeply and you remember them. Home matters to you, and home mostly means people. You have a big imagination, and you use it to make life warmer for the ones you love.",
    watchLink: { href: "/movies/avengers-age-of-ultron", label: "Start with Avengers: Age of Ultron" },
  },
];
