import { CONTACT_EMAIL } from "@/lib/site";

/**
 * Everything on /fan-theories.
 *
 * Readers send theories with the form on the page. They are kept in our inbox at
 * /fan-theories/inbox (password: THEORY_INBOX_PASSWORD) and nothing goes up by itself.
 * If saving is switched off, the form offers an email to us instead (SUBMIT_URL).
 *
 * Publish a reader's theory: press "Copy for the site" in the inbox, paste it at the top of
 * READER_THEORIES, then update the "/fan-theories" date in src/app/sitemap.ts. Example:
 *   {
 *     slug: "wong-knew-all-along",
 *     title: "Wong knew all along",
 *     by: "Priya",
 *     titles: ["doctor-strange"],
 *     text: ["One short paragraph per line.", "A second paragraph, if it needs one."],
 *     why: ["A reason, if they gave any.", "Another one."], // optional
 *     spoils: "Avengers: Doomsday", // optional, keeps the text closed until it is opened
 *   }
 * `by` is the name they asked us to show. Never publish an email address or a full name
 * they did not offer. `titles` are slugs from src/data/catalog.ts; the first one gives the poster.
 */
const EMAIL_BODY = `The name to show with my theory:

Which movies or shows it is about:

My theory:

Why I think so:
`;

export const SUBMIT_URL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("My Marvel fan theory")}&body=${encodeURIComponent(EMAIL_BODY)}`;

interface Theory {
  /** Used in the link to this theory: /fan-theories#slug */
  slug: string;
  title: string;
  titles: [string, ...string[]];
  text: string[];
  /** What fans point to. */
  why?: string[];
  /** Newer title this gives away. Keeps the text closed until it is opened. */
  spoils?: string;
}

export interface ReaderTheory extends Theory {
  by: string;
}

export interface KnownTheory extends Theory {
  why: string[];
  /** What happened to it, or what speaks against it. */
  answer: string;
  /** Where we read it. The page names these without linking; the addresses are for our own checks. */
  sources: { name: string; href: string }[];
}

export interface TheoryGroup {
  id: string;
  title: string;
  color: string;
  answerLabel: string;
  theories: KnownTheory[];
}

/** Sent in by readers. Newest first. */
export const READER_THEORIES: ReaderTheory[] = [];

const SYFY_DOOMSDAY = {
  name: "SYFY Wire, 3 Dec 2026",
  href: "https://www.yahoo.com/entertainment/movies/articles/avengers-doomsdays-wildest-fan-theories-181434685.html",
};
const ELLE_DOOMSDAY = {
  name: "ELLE India, 7 Dec 2026",
  href: "https://elle.in/life-culture/avengers-doomsday-fan-theories-12859046",
};
const SYFY_WANDAVISION = {
  name: "SYFY Wire, 9 Mar 2021",
  href: "https://www.syfy.com/syfywire/wandavision-showrunner-talks-no-mephisto",
};

/**
 * Well-known theories, retold in our own words. Read a published source before adding one.
 * No leaks, insiders or early screenings.
 */
export const KNOWN_THEORIES: TheoryGroup[] = [
  {
    id: "doomsday",
    title: "Avengers: Doomsday",
    color: "#12a150",
    answerLabel: "What speaks against it",
    theories: [
      {
        slug: "doctor-doom-wins",
        title: "Doctor Doom wins",
        titles: ["avengers-doomsday"],
        text: [
          "The Avengers lose. Doomsday ends with the universes gone and Doom ruling Battleworld, a planet made from the pieces. The heroes only get their world back in Avengers: Secret Wars.",
        ],
        why: [
          "Marvel has done it before. Infinity War ends with Thanos winning, and the next film fixes it.",
          "It is how the comics go. In Jonathan Hickman's story the heroes fail to stop the end, and Doom rules what is left.",
        ],
        answer:
          "So many people expect it that Marvel may have a twist ready. It would also be the Infinity War ending a second time.",
        sources: [
          {
            name: "LADbible, 9 Dec 2026",
            href: "https://www.ladbible.com/entertainment/film/avengers-doomsday-rumours-theories-611847-20261209",
          },
          ELLE_DOOMSDAY,
        ],
      },
      {
        slug: "steve-and-peggy-moved",
        title: "Steve and Peggy live in the Fantastic Four's universe",
        titles: ["avengers-endgame", "avengers-doomsday", "fantastic-four-first-steps"],
        spoils: "Avengers: Endgame Encore",
        text: [
          "Steve stayed in the past with Peggy, and that damaged time. So Loki, who now holds all the timelines together, moved them and their son to Earth-828, the home of the Fantastic Four.",
        ],
        why: [
          "In the new scene at the end of Endgame Encore, Loki comes to see Steve and Peggy.",
          "The last Doomsday trailer opens with the Fantastic Four at Steve's front door.",
          "Steve's son is surprised to hear that his father was a hero. In a world that never had Captain America, he would be.",
        ],
        answer:
          "Marvel has not said which world the house is in. The Fantastic Four may have travelled to Steve. He could also have kept his past a secret from his son.",
        sources: [
          SYFY_DOOMSDAY,
          { name: "Looper, 30 Nov 2026", href: "https://www.looper.com/2331539/why-loki-key-avengers-doomsday/" },
        ],
      },
      {
        slug: "doom-takes-lokis-power",
        title: "Doom gets his power from Loki",
        titles: ["loki-s2", "avengers-doomsday"],
        text: [
          "Doom needs the power of a god to build a new world. Loki already has it, because every timeline runs through his hands. So Doom finds him and takes it, or forces him to bend the timelines.",
        ],
        why: [
          "At the end of Loki season 2 he sits alone at the centre of time and keeps every universe alive.",
          "In both Secret Wars comics, Doom steals his power from a being called the Beyonder. Fans think Loki takes the Beyonder's place in the films.",
        ],
        answer:
          "This one is from March 2025, long before the first trailers. It rests on the comics and on where Loki's show left him, not on anything seen from Doomsday.",
        sources: [
          {
            name: "SlashFilm, 27 Mar 2025",
            href: "https://www.slashfilm.com/1820182/mcu-fan-theory-loki-return-avengers-doomsday/",
          },
        ],
      },
      {
        slug: "wanda-is-a-masked-witch",
        title: "Wanda is one of Doom's masked witches",
        titles: ["doctor-strange-multiverse", "avengers-doomsday", "wandavision"],
        spoils: "VisionQuest",
        text: [
          "Doom stands with three witches whose faces are covered. Fans think one of them is Wanda Maximoff, and that she is under his control.",
          "Guesses for the other two are Clea, Agatha Harkness, Sylvie and Rio Vidal.",
        ],
        why: [
          "VisionQuest ends with Doom coming for Wanda's power, so she is alive and he has found her.",
          "Hiding three faces in the marketing makes sense if at least one of them is someone we know.",
        ],
        answer: "Marvel has not said that Wanda is in the film. The three could simply be new characters from Latveria.",
        sources: [SYFY_DOOMSDAY, ELLE_DOOMSDAY],
      },
      {
        slug: "johnny-and-franklin-survive",
        title: "Johnny and Franklin live through the end of the world",
        titles: ["fantastic-four-first-steps", "avengers-doomsday"],
        text: [
          "When the universes end, Johnny Storm and his little nephew Franklin Richards make it out, because Franklin uses his power to shield them both.",
        ],
        why: [
          "One trailer shot shows Johnny holding Franklin while a bright light closes around them.",
          "Franklin brought his mother back to life in First Steps when he was a baby, so a shield is not too much to ask.",
        ],
        answer: "It is one short shot. The same light could just as well be the moment they are lost.",
        sources: [SYFY_DOOMSDAY],
      },
      {
        slug: "tobey-maguire-returns",
        title: "Tobey Maguire's Spider-Man is in it",
        titles: ["spider-man-no-way-home", "avengers-doomsday"],
        text: [
          "With heroes from so many universes in one film, fans think Tobey Maguire's Spider-Man is coming back too, and that Marvel is keeping quiet about it.",
        ],
        why: [
          "Fans spotted an eagle on the Chrysler Building in the background of a shot, and link that spot to him.",
          "He has already crossed over once, in No Way Home.",
        ],
        answer:
          "An eagle on a building is not much. The real Chrysler Building has them too, and Marvel has not confirmed him.",
        sources: [ELLE_DOOMSDAY],
      },
    ],
  },
  {
    id: "open",
    title: "Still open",
    color: "#ffd400",
    answerLabel: "What we know",
    theories: [
      {
        slug: "ned-and-mj-remember",
        title: "Ned and MJ will remember Peter",
        titles: ["spider-man-brand-new-day", "spider-man-no-way-home"],
        spoils: "Spider-Man: Brand New Day",
        text: [
          "Doctor Strange's spell made the world forget Peter Parker. Fans think it is breaking, and that Jean Grey did it. She was inside Peter's head, and then inside the heads of a huge number of people, so his memories may have spread.",
          "Another version says Ned did it himself, with magic he does not know he has.",
        ],
        why: [
          "Ned does the old handshake with Peter, looks up and says his name.",
          "MJ goes to the rooftop where they used to sit, smiles, and holds the necklace he gave her.",
          "Ned opened portals in No Way Home without any training.",
        ],
        answer:
          "Earlier in the film Jean is inside MJ's mind and finds nothing about Peter. Strange's spell may have removed the memories for good. Ned could also be working it out, because he knows that Spider-Man's name is Peter.",
        sources: [
          {
            name: "Kotaku, 4 Aug 2026",
            href: "https://kotaku.com/spider-man-brand-new-day-ned-remembers-peter-handshake-2000721545",
          },
          {
            name: "ComicBook.com, 3 Aug 2026",
            href: "https://comicbook.com/movies/feature/one-spider-man-brand-new-day-detail-has-fans-asking-some-big-questions-about-the-films-ending/",
          },
        ],
      },
      {
        slug: "strange-needed-the-snap",
        title: "Doctor Strange needed the Snap to save Earth",
        titles: ["eternals", "avengers-infinity-war"],
        text: [
          "Strange gave Thanos the Time Stone because the Snap had to happen. Earth had a second problem: a Celestial was growing inside it, and its birth would destroy the planet. Losing half of all life slowed that down.",
          "Reddit user LuckyMe111 came up with this after Eternals.",
        ],
        why: [
          "In Eternals, Ajak says that the Snap delayed the birth.",
          "She turns against her orders because she saw people bring everyone back. If the Avengers had simply beaten Thanos, she might never have changed her mind.",
        ],
        answer: "It fits what both films show, but neither of them says that Strange knew about the Celestial.",
        sources: [
          {
            name: "Digital Spy, 27 Jan 2022",
            href: "https://www.yahoo.com/entertainment/eternals-fan-theory-suggests-doctor-140500442.html",
          },
        ],
      },
      {
        slug: "eternals-made-the-ten-rings",
        title: "The Eternals made the Ten Rings",
        titles: ["shang-chi", "eternals"],
        text: [
          "Wenwu had the Ten Rings for about a thousand years, and nobody can say who made them. Fans think it was Phastos, the inventor of the Eternals, and that the rings were an early test.",
        ],
        why: [
          "Phastos makes rings to link the Eternals' minds, and they look a lot like Wenwu's.",
          "There are ten Eternals and ten rings.",
          "The rings send out a signal. It could be meant for other Eternals.",
        ],
        answer:
          "Shang-Chi only tells us what the rings are not: they are not vibranium, not Chitauri, and not from Kamar-Taj. We do not know who gets the signal.",
        sources: [
          {
            name: "Looper, 9 Nov 2021",
            href: "https://www.looper.com/655780/were-shang-chis-ten-rings-made-by-eternals",
          },
          {
            name: "ComicBook.com, 4 Sep 2025",
            href: "https://comicbook.com/movies/news/shang-chi-ten-rings-origins-mystery-avengers-doomsday-explained/",
          },
        ],
      },
      {
        slug: "next-phase-on-battleworld",
        title: "The next phase takes place on Doom's Battleworld",
        titles: ["avengers-doomsday"],
        text: [
          "Doom becomes a god in Avengers: Secret Wars, builds a new world and wipes everyone's memory. The films after it look like a fresh start, but the heroes slowly notice that something is off. The real reset only comes once Doom is beaten.",
          "Reddit user Ozymandiiass posted this one.",
        ],
        why: [
          "Battleworld comes straight from the 2015 Secret Wars comic.",
          "Marvel could tell strange one-off stories for a while, like it does in What If...?",
        ],
        answer:
          "Kevin Feige calls Secret Wars a reset, not a reboot: “Reboot is a scary word.” He wants a single timeline after it, but has not said how it happens. Some fans find this idea too complicated for a big film.",
        sources: [
          {
            name: "CinemaBlend, 2 Sep 2025",
            href: "https://www.cinemablend.com/superheroes/marvel-cinematic-universe/marvel-fan-theory-makes-bold-claim-how-mcu-will-reboot-after-secret-wars",
          },
          {
            name: "ComicBook.com, 20 Jul 2025",
            href: "https://comicbook.com/movies/news/marvel-avengers-secret-wars-reset-mcu-reboot-kevin-feige",
          },
        ],
      },
    ],
  },
  {
    id: "came-true",
    title: "Came true",
    color: "#c8ff00",
    answerLabel: "How we know",
    theories: [
      {
        slug: "cap-could-lift-the-hammer",
        title: "Captain America could always lift Thor's hammer",
        titles: ["avengers-age-of-ultron", "avengers-endgame"],
        text: [
          "At the party in Age of Ultron, the Avengers take turns trying to lift Mjolnir. Fans said Steve did not fail. He felt it move, and stopped so that Thor would not be embarrassed.",
        ],
        why: [
          "The hammer moves a little when Steve pulls, and Thor's smile disappears.",
          "In Endgame he picks it up and fights Thanos with it.",
        ],
        answer:
          "Endgame director Anthony Russo agreed: “In our heads he was able to wield it, and he didn't know that until that moment in ‘Ultron’.” Steve then decides not to.",
        sources: [
          {
            name: "Deseret News, 7 May 2019",
            href: "https://www.deseret.com/2019/5/7/20672656/captain-america-could-always-lift-thor-s-hammer-avengers-endgame-directors-say-here-s-why-he-chose-n",
          },
        ],
      },
      {
        slug: "strange-knew-tony-would-die",
        title: "Doctor Strange knew Tony had to die",
        titles: ["avengers-infinity-war", "avengers-endgame"],
        text: [
          "Strange looks at more than 14 million futures and finds one where they win. Fans said he already knew the price on that day: Tony Stark's life.",
        ],
        why: [
          "He trades the Time Stone for Tony's life, although he had said he would not.",
          "In Endgame, Tony asks if this is the future they win. Strange says: “If I tell you, it won't happen.”",
          "In the last battle he looks at Tony and holds up one finger.",
        ],
        answer: "The writers of both films said so after Endgame came out: “The only way this works is if Tony dies.”",
        sources: [
          {
            name: "CinemaBlend, 12 May 2019",
            href: "https://cinemablend.com/news/2471635/avengers-writers-confirm-deeper-meaning-of-doctor-stranges-line-to-tony-stark",
          },
        ],
      },
      {
        slug: "peter-parker-in-iron-man-2",
        title: "The boy in the Iron Man mask is Peter Parker",
        titles: ["iron-man-2", "spider-man-homecoming"],
        text: [
          "At the Stark Expo in Iron Man 2, a small boy in an Iron Man mask stands up to a drone. Iron Man lands behind him, destroys it and says: “Nice work, kid.” Fans said the boy was a young Peter Parker.",
        ],
        why: [
          "He is the right age.",
          "The Expo is in Queens, where Peter lives.",
          "Peter is a big fan of Iron Man.",
        ],
        answer:
          "Tom Holland confirmed it in June 2017, after talking to Kevin Feige: “I can confirm that, that is Peter Parker.”",
        sources: [
          {
            name: "HuffPost, 26 Jun 2017",
            href: "https://huffingtonpost.co.uk/entry/tom-holland-officially-confirms-spider-man-was-in-iron-man-2_n_59508ea4e4b0da2c731c7080",
          },
        ],
      },
      {
        slug: "stan-lee-is-one-man",
        title: "Stan Lee plays the same man in every film",
        titles: ["guardians-of-the-galaxy-vol-2"],
        text: [
          "A museum guard, a bartender, a delivery man. Fans said all of Stan Lee's cameos were one person, and that he was Uatu the Watcher, who sees everything that happens.",
        ],
        why: ["He turns up in film after film, in different places and different years, and always sees what is going on."],
        answer:
          "Half right. In Guardians Vol. 2 he tells a group of Watchers about his time as a delivery man, and Kevin Feige said he is “this same character who's popped up in all these films”. He talks to the Watchers, but he is not one of them.",
        sources: [
          {
            name: "Flickering Myth, 29 Apr 2017",
            href: "https://www.flickeringmyth.com/kevin-feige-confirms-fan-theory-about-stan-lee-and-his-marvel-cameos/",
          },
        ],
      },
      {
        slug: "three-spider-men",
        title: "Three Spider-Men in one film",
        titles: ["spider-man-no-way-home"],
        text: [
          "Before No Way Home came out, fans said Tobey Maguire and Andrew Garfield would put the suit back on and fight next to Tom Holland.",
        ],
        why: ["The trailers showed villains from the older films, so fans asked where their heroes were."],
        answer:
          "All three fight side by side at the end. Fans were also right that Matt Murdock, better known as Daredevil, would show up.",
        sources: [{ name: "TheWrap, 22 Dec 2021", href: "https://www.thewrap.com/spider-man-no-way-home-theories-true" }],
      },
      {
        slug: "endgame-time-travel",
        title: "The Avengers use time travel to undo the Snap",
        titles: ["avengers-endgame"],
        text: [
          "After Infinity War, half of all life was gone. Fans said there was only one way to get everyone back: go to the past.",
        ],
        why: ["It was hard to see what else could undo what Thanos did.", "Photos from the set pointed to it."],
        answer:
          "Endgame is one big Time Heist. The team goes back to 2012, 2013, 2014 and 1970 to borrow the Stones, then uses them to bring everyone back.",
        sources: [
          {
            name: "Esquire, 28 Apr 2019",
            href: "https://www.yahoo.com/entertainment/avengers-endgame-fan-theories-were-100000287.html",
          },
        ],
      },
    ],
  },
  {
    id: "ruled-out",
    title: "Ruled out",
    color: "#e11d2e",
    answerLabel: "Why not",
    theories: [
      {
        slug: "mephisto-behind-wandavision",
        title: "Mephisto is behind WandaVision",
        titles: ["wandavision", "ironheart"],
        text: [
          "Week after week, fans were sure that Mephisto, Marvel's devil, was running Westview, and that he would show his face in the last episode.",
        ],
        why: [
          "Dottie says: “The devil's in the details.”",
          "Pietro calls the twins “demon spawn”.",
          "Agnes keeps talking about a husband, Ralph, whom we never see.",
        ],
        answer:
          "Ralph was just a man from the town. Showrunner Jac Schaeffer said: “The big bad is grief.” Mephisto did arrive in the end, four years later, in Ironheart. Sacha Baron Cohen plays him.",
        sources: [
          SYFY_WANDAVISION,
          {
            name: "Nerdist, 3 Jul 2025",
            href: "https://nerdist.com/article/mcu-mephisto-theories-wandavision-to-agatha-all-along/",
          },
        ],
      },
      {
        slug: "quicksilver-from-the-x-men",
        title: "WandaVision's Quicksilver came from the X-Men films",
        titles: ["wandavision"],
        text: [
          "Wanda opens her door and her dead brother is standing there, played by Evan Peters. He was Quicksilver in the X-Men films. Fans were sure that the two universes had just met.",
        ],
        why: ["Marvel picked the one actor who had played the same hero for another studio.", "He has super speed too."],
        answer: "He was Ralph Bohner, a man who lives in Westview. Agatha Harkness was controlling him.",
        sources: [SYFY_WANDAVISION],
      },
      {
        slug: "stones-spell-thanos",
        title: "The Infinity Stones spell THANOS",
        titles: ["avengers-infinity-war", "thor-ragnarok"],
        text: [
          "Take the first letter of the thing each Stone is kept in: Tesseract, Aether, Necklace, Orb, Scepter. Add an H and you get THANOS. Only the Soul Stone was missing, so fans went looking for an H. Many of them picked Heimdall.",
        ],
        why: ["Five letters out of six fit.", "Heimdall's eyes glow orange, the colour of the Soul Stone."],
        answer:
          "The Soul Stone was on the planet Vormir. Writer Stephen McFeely said of the spelling idea: “That seems fairly random.”",
        sources: [
          {
            name: "ComicBook.com, 29 Apr 2018",
            href: "https://comicbook.com/marvel/news/avengers-infinity-war-thanos-soul-stone-theory-debunked/",
          },
        ],
      },
      {
        slug: "ant-man-inside-thanos",
        title: "Ant-Man beats Thanos from the inside",
        titles: ["avengers-endgame", "ant-man"],
        text: [
          "Ant-Man shrinks, gets inside Thanos by the back way, and grows to full size. The fight is over in a second.",
        ],
        why: ["He can be as small as an insect or as big as a building.", "He was missing from the fight in Infinity War."],
        answer:
          "Endgame writer Christopher Markus said Thanos is too tough: “Thanos could take a punch from the Hulk, we've seen that.” Ant-Man would be the one who gets crushed.",
        sources: [
          {
            name: "SlashFilm, 7 Jun 2019",
            href: "https://www.slashfilm.com/566947/ant-man-attacking-thanos-butt-debunked/",
          },
        ],
      },
    ],
  },
];
