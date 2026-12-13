/**
 * Major MCU events in story order, checked against the plots and the "Marvel Cinematic Universe
 * timeline" article on Wikipedia (which follows Marvel's 2023 timeline book).
 */
export interface McuEvent {
  slug: string;
  name: string;
  /** Short label for the jump links */
  short: string;
  when: string;
  what: string[];
  why: string;
  /** First title is the main one and supplies the poster */
  titles: string[];
  characters: string[];
  /** Page on this site that goes deeper */
  more?: { href: string; label: string };
}

export const MCU_EVENTS: McuEvent[] = [
  {
    slug: "captain-america-lost",
    name: "Captain America is lost in the ice",
    short: "Cap in the ice",
    when: "1945",
    what: [
      "Steve Rogers boards Red Skull's bomber to stop it from attacking American cities. During the fight, Red Skull grabs the Tesseract and it pulls him into space.",
      "Steve cannot land the plane safely, so he crashes it in the Arctic. He is frozen for almost 70 years.",
    ],
    why: "Howard Stark finds the Tesseract while looking for Steve, so it ends up with S.H.I.E.L.D. Steve wakes up just before the Avengers are formed.",
    titles: ["captain-america-the-first-avenger"],
    characters: ["steve-rogers", "red-skull", "peggy-carter", "bucky-barnes"],
  },
  {
    slug: "i-am-iron-man",
    name: "Tony Stark says he is Iron Man",
    short: "I am Iron Man",
    when: "2008 (some guides say 2010)",
    what: [
      "Weapons maker Tony Stark is captured in Afghanistan and builds an armored suit to escape. Back home he builds a better one and beats Obadiah Stane, the partner who betrayed him.",
      "He is told to keep the suit a secret. Instead he tells the press, \"I am Iron Man.\"",
    ],
    why: "The world now knows about a modern superhero. Soon after, Nick Fury comes to talk to Tony about the Avengers Initiative.",
    titles: ["iron-man"],
    characters: ["tony-stark", "pepper-potts", "war-machine", "nick-fury"],
  },
  {
    slug: "battle-of-new-york",
    name: "Battle of New York",
    short: "Battle of New York",
    when: "May 2012",
    what: [
      "Loki steals the Tesseract and uses it to open a portal over Manhattan. The alien Chitauri army comes through.",
      "Six heroes fight together for the first time. Tony Stark flies a nuclear missile into the portal, and Natasha Romanoff closes it behind him.",
    ],
    why: "The Avengers become a team, and everyone learns that aliens are real. Thanos was behind the attack. The Time Heist later comes back to this day.",
    titles: ["the-avengers"],
    characters: ["tony-stark", "steve-rogers", "thor", "bruce-banner", "natasha-romanoff", "clint-barton", "loki", "nick-fury"],
  },
  {
    slug: "fall-of-shield",
    name: "The fall of S.H.I.E.L.D.",
    short: "Fall of S.H.I.E.L.D.",
    when: "2014",
    what: [
      "Steve Rogers learns that Hydra has been hiding inside S.H.I.E.L.D. for decades. It plans to use three armed Helicarriers to kill millions of people it sees as a threat.",
      "Steve, Natasha Romanoff and Sam Wilson bring the Helicarriers down. Natasha puts the agency's secrets online for everyone to see.",
    ],
    why: "The Avengers lose the agency that backed them. Steve also finds out that his friend Bucky Barnes is alive and was turned into the Winter Soldier.",
    titles: ["captain-america-the-winter-soldier"],
    characters: ["steve-rogers", "natasha-romanoff", "sam-wilson", "bucky-barnes", "nick-fury"],
  },
  {
    slug: "battle-of-sokovia",
    name: "Battle of Sokovia",
    short: "Sokovia",
    when: "2015",
    what: [
      "Tony Stark and Bruce Banner try to build a program that will protect the world. It becomes Ultron, who decides that people are the problem.",
      "Ultron lifts a city in Sokovia into the sky so he can drop it and end human life. The Avengers get people out and break the city apart in the air. Pietro Maximoff dies saving Clint Barton.",
    ],
    why: "Vision is born and Wanda Maximoff joins the Avengers. The damage leads to the Sokovia Accords and gives Zemo his reason for revenge.",
    titles: ["avengers-age-of-ultron"],
    characters: ["tony-stark", "steve-rogers", "wanda-maximoff", "vision", "ultron", "clint-barton"],
  },
  {
    slug: "civil-war",
    name: "The Avengers split",
    short: "Civil War",
    when: "2016",
    what: [
      "After more people die on a mission in Lagos, the United Nations wants control of the Avengers through the Sokovia Accords. Tony Stark signs. Steve Rogers refuses.",
      "Zemo frames Bucky Barnes for a bombing that kills the king of Wakanda. The two sides fight at an airport in Germany. Zemo then shows Tony that Bucky, under Hydra's control, killed his parents.",
    ],
    why: "The team breaks up and Steve goes on the run. The Avengers are still split when Thanos arrives. T'Challa becomes king of Wakanda, and Spider-Man meets the team.",
    titles: ["captain-america-civil-war", "black-panther", "black-widow"],
    characters: ["tony-stark", "steve-rogers", "bucky-barnes", "tchalla", "zemo", "peter-parker"],
  },
  {
    slug: "ragnarok",
    name: "Ragnarok destroys Asgard",
    short: "Ragnarok",
    when: "2017",
    what: [
      "When Odin dies, his first child Hela is set free. She breaks Thor's hammer and takes over Asgard, which makes her stronger.",
      "Thor sees that he cannot beat her there. He has Loki wake the fire demon Surtur, who destroys Asgard and Hela with it. The people get away by ship.",
    ],
    why: "Asgard is gone and its people need a new home. Loki also took the Tesseract on his way out, and Thanos comes for it soon after.",
    titles: ["thor-ragnarok"],
    characters: ["thor", "loki", "hela", "valkyrie", "bruce-banner", "odin"],
  },
  {
    slug: "snap",
    name: "The Snap",
    short: "The Snap",
    when: "2018",
    what: [
      "Thanos collects all six Infinity Stones. Heroes fight him on Titan and in Wakanda, but he takes the last Stone from Vision's forehead.",
      "He snaps his fingers and half of all life in the universe turns to dust. A few weeks later the Avengers find him, but he has already destroyed the Stones. Thor kills him.",
    ],
    why: "The heroes lose, and there seems to be no way back. The world lives with the loss for five years.",
    titles: ["avengers-infinity-war", "ant-man-and-the-wasp", "avengers-endgame"],
    characters: ["thanos", "tony-stark", "steve-rogers", "thor", "stephen-strange", "wanda-maximoff", "vision", "gamora"],
  },
  {
    slug: "time-heist",
    name: "The Time Heist",
    short: "Time Heist",
    when: "2023",
    what: [
      "Scott Lang gets out of the Quantum Realm after five years. For him it was only five hours, which gives the Avengers an idea for time travel.",
      "They split up and take the six Stones from 1970, 2012, 2013 and 2014. Natasha Romanoff gives her life on Vormir for the Soul Stone.",
    ],
    why: "It makes it possible to bring everyone back. It also goes wrong twice: the Thanos of 2014 finds out, and the Loki of 2012 escapes with the Tesseract.",
    titles: ["avengers-endgame", "loki-s1"],
    characters: ["tony-stark", "steve-rogers", "natasha-romanoff", "clint-barton", "bruce-banner", "scott-lang", "nebula", "rocket"],
  },
  {
    slug: "blip",
    name: "The Blip",
    short: "The Blip",
    when: "Fall 2023",
    what: [
      "Bruce Banner puts on a new gauntlet with the six Stones and brings back everyone who vanished. They have not aged, but five years have passed.",
      "The names can be confusing. Marvel's Kevin Feige calls the loss the Snap and the return the Blip. Many later titles use \"the Blip\" for the whole thing.",
    ],
    why: "Billions of people come back to homes, jobs and families that have moved on. Many later stories start from that problem.",
    titles: ["avengers-endgame", "spider-man-far-from-home", "falcon-winter-soldier"],
    characters: ["bruce-banner", "tony-stark", "peter-parker", "sam-wilson"],
  },
  {
    slug: "battle-of-earth",
    name: "Battle of Earth",
    short: "Battle of Earth",
    when: "Fall 2023",
    what: [
      "The Thanos of 2014 follows the Avengers to the present and destroys their base. He wants to use the Stones to wipe out the universe and make a new one.",
      "The heroes who just came back join the fight. Tony Stark takes the Stones and uses them to turn Thanos and his army to dust. It costs him his life.",
    ],
    why: "It ends the Infinity Saga. Tony is dead, Steve Rogers returns the Stones and stays in the past, and he gives his shield to Sam Wilson.",
    titles: ["avengers-endgame"],
    characters: ["tony-stark", "steve-rogers", "thor", "thanos", "carol-danvers", "peter-parker", "nebula", "sam-wilson"],
  },
  {
    slug: "multiverse-opens",
    name: "The multiverse opens",
    short: "Multiverse opens",
    when: "Outside normal time, seen after Endgame",
    what: [
      "The Loki who escaped in 2012 is arrested by the Time Variance Authority. This group removes every timeline except one, called the Sacred Timeline.",
      "Loki and Sylvie find the man who runs it, He Who Remains. He says he is all that stops a war between his other selves. Sylvie kills him anyway, and new timelines grow everywhere.",
    ],
    why: "Nobody is keeping the timelines in order any more. This is the start of the main story of the Multiverse Saga.",
    titles: ["loki-s1", "what-if-s1", "ant-man-quantumania"],
    characters: ["loki", "sylvie", "mobius", "he-who-remains", "kang"],
  },
  {
    slug: "westview",
    name: "Wanda takes over Westview",
    short: "Westview",
    when: "Late 2023, about three weeks after the Blip",
    what: [
      "Wanda Maximoff is grieving for Vision, and her magic turns the town of Westview into a TV sitcom. It makes a new Vision and two sons, and traps the people who live there in her story.",
      "The witch Agatha Harkness works out what she is doing and tries to steal her power. Wanda beats her and lets the town go, but loses her family when the spell ends.",
    ],
    why: "Wanda becomes the Scarlet Witch and starts to read the Darkhold, which leads into the second Doctor Strange film. Vision's old body is also rebuilt and flies away with his memories.",
    titles: ["wandavision", "doctor-strange-multiverse", "agatha-all-along"],
    characters: ["wanda-maximoff", "vision", "agatha-harkness", "monica-rambeau"],
  },
  {
    slug: "new-captain-america",
    name: "Sam Wilson becomes Captain America",
    short: "New Captain America",
    when: "2024",
    what: [
      "Sam Wilson does not feel the shield is his, so he gives it to the government. They hand it to a soldier, John Walker, who later kills a man with it in public.",
      "Sam and Bucky Barnes take the shield back. Sam wears it for the first time in New York, where he stops an attack by a group called the Flag Smashers.",
    ],
    why: "The world has a new Captain America. It also starts the path that takes John Walker to Valentina Allegra de Fontaine and the New Avengers.",
    titles: ["falcon-winter-soldier", "captain-america-brave-new-world"],
    characters: ["sam-wilson", "bucky-barnes", "john-walker", "zemo", "sharon-carter"],
  },
  {
    slug: "emergence",
    name: "The Emergence is stopped",
    short: "The Emergence",
    when: "2024",
    what: [
      "The Eternals learn why they were sent to Earth. A giant being called Tiamut is growing inside the planet, and its birth will destroy the world.",
      "Most of them turn against their maker, Arishem. Sersi uses their shared power to turn Tiamut to stone as it rises from the Indian Ocean.",
    ],
    why: "Earth is saved, but a huge stone body is left in the sea. In Captain America: Brave New World, countries argue over it after a rare metal, adamantium, is found there.",
    titles: ["eternals", "captain-america-brave-new-world"],
    characters: ["sersi", "ikaris", "thena", "druig"],
  },
  {
    slug: "peter-parker-forgotten",
    name: "The world forgets Peter Parker",
    short: "Peter is forgotten",
    when: "Late 2024",
    what: [
      "Everyone has learned that Peter Parker is Spider-Man. He asks Doctor Strange for a spell to make them forget, but it goes wrong and pulls in people from other universes who know him.",
      "Peter and two other Spider-Men cure the villains. When the sky starts to break open, the only fix is a new spell that makes everyone forget Peter Parker.",
    ],
    why: "People from several universes meet for the first time. Peter is left alone, and that is where his next film picks up four years later.",
    titles: ["spider-man-no-way-home", "spider-man-brand-new-day"],
    characters: ["peter-parker", "stephen-strange", "ned-leeds", "happy-hogan", "matt-murdock"],
  },
  {
    slug: "loki-holds-the-timelines",
    name: "Loki holds the timelines together",
    short: "Loki saves time",
    when: "Outside normal time, after the multiverse opens",
    what: [
      "The machine that handles the flow of time cannot cope with so many new timelines. Loki tries again and again to save it, and learns that it was built to delete them.",
      "He destroys the machine, takes hold of the dying timelines himself and sits down at the end of time to keep them alive.",
    ],
    why: "The multiverse is here to stay, and it lives because of Loki. The Time Variance Authority stops removing timelines and watches for versions of He Who Remains instead.",
    titles: ["loki-s2", "deadpool-wolverine"],
    characters: ["loki", "mobius", "sylvie", "he-who-remains"],
  },
  {
    slug: "new-avengers",
    name: "The Void and the New Avengers",
    short: "New Avengers",
    when: "2027",
    what: [
      "Valentina Allegra de Fontaine tries to get rid of the agents who did her secret work. They survive and meet Bob, a test subject with great power and a dark side called the Void.",
      "The Void covers New York in darkness. Yelena Belova and the others reach Bob inside it and help him take control. Valentina then presents them to the press as the New Avengers.",
    ],
    why: "There is an official team of Avengers again, and Sam Wilson is putting together one of his own. In the last scene, set 14 months later, a ship with a \"4\" on it arrives from another universe.",
    titles: ["thunderbolts", "fantastic-four-first-steps"],
    characters: ["yelena-belova", "bucky-barnes", "john-walker", "red-guardian", "ghost", "sentry"],
  },
  {
    slug: "doctor-doom-appears",
    name: "Doctor Doom appears",
    short: "Doctor Doom",
    when: "About 2028 to 2029 in the main universe",
    what: [
      "In the Fantastic Four's universe, Sue Storm finds a man in a green cloak with her young son, Franklin. He is holding a metal mask.",
      "Doom also reaches the main universe. In the 2026 cut of Avengers: Endgame, he teleports Bruce Banner out of a cell and says he is there to \"collect\" him. In VisionQuest, he wakes Wanda Maximoff in the ruins of Mount Wundagore and says her powers will be his.",
    ],
    why: "These scenes lead into Avengers: Doomsday. So far, no film or show has explained his plan.",
    titles: ["fantastic-four-first-steps", "avengers-endgame"],
    characters: ["doctor-doom", "sue-storm", "bruce-banner", "wanda-maximoff"],
    more: { href: "/doctor-doom", label: "Read more about Doctor Doom" },
  },
];

/** Chapters for the events page. Each has its own color; `events` are slugs in story order. */
export const EVENT_CHAPTERS: { title: string; color: string; events: string[] }[] = [
  { title: "The first heroes", color: "#2766ff", events: ["captain-america-lost", "i-am-iron-man", "battle-of-new-york"] },
  { title: "Things fall apart", color: "#e11d2e", events: ["fall-of-shield", "battle-of-sokovia", "civil-war", "ragnarok"] },
  { title: "The fight against Thanos", color: "#7b3fe4", events: ["snap", "time-heist", "blip", "battle-of-earth"] },
  { title: "After the Blip", color: "#ffd400", events: ["multiverse-opens", "westview", "new-captain-america", "emergence"] },
  { title: "What comes next", color: "#00c2a8", events: ["peter-parker-forgotten", "loki-holds-the-timelines", "new-avengers", "doctor-doom-appears"] },
];
