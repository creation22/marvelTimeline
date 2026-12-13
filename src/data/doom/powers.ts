export type Evidence = "seen" | "hinted" | "comics";

/** The same wording is used on the figure and in the list, so the two always agree. */
export const EVIDENCE_LABEL: Record<Evidence, string> = {
  seen: "Seen on screen",
  hinted: "Hinted on screen",
  comics: "Comics only so far",
};

export interface Source {
  label: string;
  href: string;
}

export interface Power {
  id: string;
  /** Body part the callout points at. */
  part: string;
  name: string;
  /** One line for the callout. */
  short: string;
  evidence: Evidence;
  screen: string;
  screenSources?: Source[];
  comics: string;
  comicsSource: Source;
}

const WIKI_DOOM = "https://en.wikipedia.org/wiki/Doctor_Doom";

export const POWERS: Power[] = [
  {
    id: "mind",
    part: "Mask",
    name: "Genius mind",
    short: "Scientist, inventor, body swapper",
    evidence: "comics",
    screen: "The trailers have not shown his inventions or a body swap.",
    comics:
      "One of the smartest people alive. He builds robot doubles called Doombots, and he built a time machine in his very first issue. Aliens called the Ovoids also taught him to swap bodies with someone by looking them in the eye.",
    comicsSource: { label: "Wikipedia: Doctor Doom", href: WIKI_DOOM },
  },
  {
    id: "sorcery",
    part: "Raised hand",
    name: "Sorcery",
    short: "Spells, demons, other dimensions",
    evidence: "hinted",
    screen:
      "Some 2026 credit scenes point to magic. They are spoilers, so they stay closed in the “Who is Doctor Doom?” part above.",
    comics:
      "His mother was a witch. He trained with monks in Tibet and later with Morgan le Fay. His spells can throw and soak up energy, heal, call demons and open ways to other dimensions. Doctor Strange has said Doom could be Sorcerer Supreme.",
    comicsSource: { label: "Wikipedia: Doctor Doom", href: WIKI_DOOM },
  },
  {
    id: "machines",
    part: "Raised gauntlet",
    name: "Control of machines",
    short: "Wakes an army of Sentinels",
    evidence: "hinted",
    screen:
      "He strikes the ground and fallen Sentinels, giant robots built to hunt mutants, rise again. The trailer does not say if that is technology or magic.",
    screenSources: [
      { label: "Comic Basics: August trailer", href: "https://www.comicbasics.com/hell-answers-to-me-for-i-am-doom-avengers-doomsday-trailer-reveals-thors-brutal-defeat-at-d23/" },
    ],
    comics: "He can control machines with his mind. The word for it is technopathy. He uses it to command his Doombots.",
    comicsSource: {
      label: "The Direct: Doom's powers",
      href: "https://thedirect.com/article/avengers-doomsday-doctor-doom-powers-threat",
    },
  },
  {
    id: "armor",
    part: "Chest armor",
    name: "Armor and strength",
    short: "Stops Thor's axe with his fingers",
    evidence: "seen",
    screen:
      "He stops Stormbreaker, Thor's axe, with his fingers and does not move. We do not know yet if that is strength, a force field or magic.",
    screenSources: [
      { label: "Gizmodo: final trailer", href: "https://gizmodo.com/everything-we-noticed-in-the-final-trailer-for-avengers-doomsday-2000843986" },
    ],
    comics:
      "The suit is close to unbreakable and makes him strong enough to fight the Thing. Its force field stops almost any attack, but he cannot attack through it while it is up.",
    comicsSource: { label: "CBR: Doom's armor", href: "https://www.cbr.com/dr-doom-body-armor-weird-facts/" },
  },
  {
    id: "blasts",
    part: "Lowered gauntlet",
    name: "Energy blasts",
    short: "A green beam sends Thor flying",
    evidence: "seen",
    screen: "Right after he blocks Stormbreaker, he hits Thor with a beam of green energy and throws him back.",
    screenSources: [
      { label: "Variety: August trailer", href: "https://au.variety.com/2026/film/news/avengers-doomsday-trailer-d23-39418/" },
    ],
    comics: "The armor has lasers, a small blaster in one finger, and a shock for anyone who grabs him.",
    comicsSource: {
      label: "BGR: five armor abilities",
      href: "https://www.bgr.com/2223949/doctor-doom-armor-abilities-avengers-doomsday-villain/",
    },
  },
  {
    id: "latveria",
    part: "Cloak",
    name: "King of Latveria",
    short: "A whole country, and its army",
    evidence: "seen",
    screen:
      "Latveria has an empty seat at Sue Storm's world council in The Fantastic Four: First Steps. The final trailer shows Doom in a palace with followers.",
    screenSources: [
      { label: "SlashFilm: the empty seat", href: "https://www.slashfilm.com/1922928/doctor-doom-easter-egg-the-fantastic-four-first-steps-explained" },
      { label: "Gizmodo: the palace", href: "https://gizmodo.com/everything-we-noticed-in-the-final-trailer-for-avengers-doomsday-2000843986" },
    ],
    comics:
      "No spell needed for this one. He is the absolute ruler of Latveria, so its money, army and laws are his. As head of state he also has diplomatic immunity, so other countries can rarely put him on trial.",
    comicsSource: { label: "Wikipedia: Doctor Doom", href: WIKI_DOOM },
  },
  {
    id: "flight",
    part: "Boots",
    name: "Flight",
    short: "Jets built into the armor",
    evidence: "comics",
    screen: "We have found no trailer shot of him flying.",
    comics:
      "Jets carry him. Early comics put a pair on his waist and later ones moved them to his back. When he took over the Iron Man name, they were in his boots.",
    comicsSource: { label: "CBR: Doom's armor", href: "https://www.cbr.com/dr-doom-body-armor-weird-facts/" },
  },
];

export interface Feat {
  year: string;
  name: string;
  text: string;
  /** Ends the story, so it stays closed until opened. */
  lost: string;
  issue: string;
  source: Source;
}

export const FEATS: Feat[] = [
  {
    year: "1966",
    name: "He steals the Silver Surfer's power",
    text: "Doom invites the Surfer to his castle, hooks him up to a machine and drains his cosmic power. Then he takes the board too.",
    lost: "Galactus had locked the Surfer's power to Earth. Doom flies too far up, hits that barrier and the power is gone.",
    issue: "Fantastic Four #57 to #60",
    source: {
      label: "Marvel: the stolen board",
      href: "https://www.marvel.com/articles/comics/what-happened-when-doctor-doom-stole-the-silver-surfer-s-board",
    },
  },
  {
    year: "1985",
    name: "He steals the Beyonder's power",
    text: "The Beyonder is a being so strong he builds a planet just to watch heroes and villains fight on it. Doom takes that power for himself.",
    lost: "Doom cannot keep it under control. The Beyonder, hiding inside the villain Klaw, takes it back.",
    issue: "Secret Wars #10 to #12",
    source: { label: "Wikipedia: Secret Wars", href: "https://en.wikipedia.org/wiki/Secret_Wars" },
  },
  {
    year: "2015",
    name: "He becomes God Emperor",
    text: "The multiverse dies. Doom takes the power of the Beyonders, saves the last pieces of it, and joins them into one planet called Battleworld. He rules it as a god.",
    lost: "Reed Richards makes him admit that Reed would have done better with the power. It passes to Reed, and Battleworld ends.",
    issue: "Secret Wars (2015) #1 to #9",
    source: {
      label: "Wikipedia: Secret Wars (2015)",
      href: "https://en.wikipedia.org/wiki/Secret_Wars_(2015_comic_book)",
    },
  },
];

export const WEAKNESS = {
  name: "His weakness is pride",
  text: [
    "In college, Reed Richards told him the numbers for his machine were slightly off. Doom would not listen. The machine blew up, scarred his face, and he blamed Reed.",
    "That grudge has cost him ever since. He needs to win, and he needs Reed to see it. So he stops to gloat when he should finish the job.",
  ],
  sources: [
    {
      label: "SlashFilm: the feud with Reed",
      href: "https://www.slashfilm.com/2070202/reed-richards-doctor-doom-feud-explained",
    },
    {
      label: "ComicBook.com: his ego",
      href: "https://comicbook.com/comics/news/doctor-doom-just-revealed-his-biggest-weaknes-which-must-be-in-the-mcu/",
    },
  ],
};
