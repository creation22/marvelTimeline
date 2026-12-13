/**
 * Infinity Stone ownership, checked against the film plots (Wikipedia and the MCU wiki).
 * Covers the main timeline only; the copies borrowed in Endgame are in `borrowed`.
 */
export interface StoneHolder {
  name: string;
  /** Character page slug, when the holder has one */
  character?: string;
  when: string;
  /** How this holder got it */
  how: string;
  /** Title where the handover happens or is told */
  title: string;
}

export interface InfinityStone {
  slug: string;
  name: string;
  colorName: string;
  color: string;
  heldIn: string;
  power: string;
  /** Short names for the overview table, in order */
  summary: string;
  holders: StoneHolder[];
  /** What happened to the main-timeline Stone */
  fate: string;
  /** The copy the Avengers took from the past in Endgame */
  borrowed: string;
}

export const INFINITY_STONES: InfinityStone[] = [
  {
    slug: "space-stone",
    name: "Space Stone",
    colorName: "Blue",
    color: "#2766ff",
    heldIn: "Tesseract",
    power: "Opens portals and moves people or things anywhere in the universe. It is also a huge source of energy.",
    summary: "Odin, Red Skull, S.H.I.E.L.D., Mar-Vell, S.H.I.E.L.D. again, Loki, Asgard, Loki again, Thanos",
    holders: [
      { name: "Odin", character: "odin", when: "Long ago", how: "The Tesseract was part of his treasure. It was left on Earth, hidden in the town of Tønsberg, Norway.", title: "captain-america-the-first-avenger" },
      { name: "Red Skull", character: "red-skull", when: "1942", how: "He steals it from Tønsberg and uses it to power Hydra's weapons. When he grabs it in 1945, it throws him across space.", title: "captain-america-the-first-avenger" },
      { name: "S.H.I.E.L.D.", when: "After 1945", how: "Howard Stark finds it on the ocean floor. It later goes to the agency he helps start.", title: "captain-america-the-first-avenger" },
      { name: "Mar-Vell", when: "1980s", how: "A Kree scientist living as Dr. Wendy Lawson. She uses it to build a light-speed engine and hides it in her lab in orbit.", title: "captain-marvel" },
      { name: "S.H.I.E.L.D. again", when: "1995", how: "Goose the Flerken swallows it in the lab, then coughs it up on Nick Fury's desk.", title: "captain-marvel" },
      { name: "Loki", character: "loki", when: "2012", how: "He steals it from a S.H.I.E.L.D. base and uses it to bring the Chitauri army to New York.", title: "the-avengers" },
      { name: "Asgard", when: "2012", how: "After the battle, Thor takes it home with Loki as his prisoner. It is kept in Odin's vault.", title: "the-avengers" },
      { name: "Loki again", character: "loki", when: "2017", how: "He passes it in the vault while Asgard is falling. The next film shows that he took it.", title: "thor-ragnarok" },
      { name: "Thanos", character: "thanos", when: "2018", how: "He attacks the Asgardian ship. Loki gives up the Tesseract to save Thor, and Thanos crushes the cube to get the Stone.", title: "avengers-infinity-war" },
    ],
    fate: "Destroyed by Thanos in 2018.",
    borrowed: "The Avengers lose the 2012 Tesseract when Loki escapes with it. Tony Stark and Steve Rogers take the 1970 one from Camp Lehigh instead.",
  },
  {
    slug: "mind-stone",
    name: "Mind Stone",
    colorName: "Yellow",
    color: "#ffd400",
    heldIn: "Scepter",
    power: "Controls minds, fires energy blasts and can wake up artificial life. Hydra's tests with it also gave Pietro Maximoff his speed and made Wanda's magic stronger.",
    summary: "Thanos, Loki, S.H.I.E.L.D. and Hydra, the Avengers, Ultron, Vision, Thanos again",
    holders: [
      { name: "Thanos", character: "thanos", when: "Before 2012", how: "He already has it, inside the Scepter. How he found it is never shown.", title: "the-avengers" },
      { name: "Loki", character: "loki", when: "2012", how: "He is lent the Scepter so he can take Earth and bring back the Tesseract.", title: "the-avengers" },
      { name: "S.H.I.E.L.D., then Hydra", when: "2012", how: "It is handed to S.H.I.E.L.D. after the battle, but the agents are secretly Hydra. Baron Strucker ends up testing it on people.", title: "captain-america-the-winter-soldier" },
      { name: "The Avengers", when: "2015", how: "They raid Strucker's base in Sokovia. Tony Stark and Bruce Banner then use what is inside it to make Ultron.", title: "avengers-age-of-ultron" },
      { name: "Ultron", character: "ultron", when: "2015", how: "He steals the Scepter, breaks it open and puts the Stone into a new body.", title: "avengers-age-of-ultron" },
      { name: "Vision", character: "vision", when: "2015 to 2018", how: "The Avengers take that body and bring it to life as Vision. The Stone stays in his forehead.", title: "avengers-age-of-ultron" },
      { name: "Thanos again", character: "thanos", when: "2018", how: "Wanda destroys the Stone and Vision with it. Thanos turns back time and pulls the Stone from Vision's head.", title: "avengers-infinity-war" },
    ],
    fate: "Destroyed by Thanos in 2018. It was the last Stone he collected.",
    borrowed: "Steve Rogers takes the 2012 Scepter from Hydra agents by pretending to be one of them.",
  },
  {
    slug: "reality-stone",
    name: "Reality Stone",
    colorName: "Red",
    color: "#e11d2e",
    heldIn: "Aether",
    power: "Changes matter and creates illusions that feel real. As the Aether it is a red liquid that can live inside a person and slowly kill them.",
    summary: "Malekith, Asgard (hidden), Jane Foster, Malekith again, the Collector, Thanos",
    holders: [
      { name: "Malekith", character: "malekith", when: "Long ago", how: "The leader of the Dark Elves plans to use the Aether to plunge the Nine Realms into darkness.", title: "thor-the-dark-world" },
      { name: "Asgard", when: "Long ago", how: "Bor, Odin's father, beats the Dark Elves and has the Aether hidden where no one should find it.", title: "thor-the-dark-world" },
      { name: "Jane Foster", character: "jane-foster", when: "2013", how: "She falls through a portal to the hiding place and the Aether enters her body.", title: "thor-the-dark-world" },
      { name: "Malekith again", character: "malekith", when: "2013", how: "He draws it out of Jane and takes its power. Thor stops him in London.", title: "thor-the-dark-world" },
      { name: "The Collector", when: "2013 to 2018", how: "Sif and Volstagg bring it to Taneleer Tivan on Knowhere. Asgard already has the Tesseract and thinks two Stones in one place is a risk.", title: "thor-the-dark-world" },
      { name: "Thanos", character: "thanos", when: "2018", how: "He takes it from the Collector before the Guardians arrive, then hides the ruins behind an illusion.", title: "avengers-infinity-war" },
    ],
    fate: "Destroyed by Thanos in 2018.",
    borrowed: "Rocket and Thor go to Asgard in 2013, where Rocket draws the Aether out of Jane Foster.",
  },
  {
    slug: "power-stone",
    name: "Power Stone",
    colorName: "Purple",
    color: "#8b3fd9",
    heldIn: "Orb",
    power: "Gives great strength and can wipe out life on a whole planet. Most people who touch it are destroyed at once.",
    summary: "Hidden on Morag, Peter Quill, Ronan, the Guardians, the Nova Corps, Thanos",
    holders: [
      { name: "Hidden on Morag", when: "Until 2014", how: "The Orb sits in a temple on an empty planet. The Collector shows that giant beings called Celestials once used the Stone.", title: "guardians-of-the-galaxy" },
      { name: "Peter Quill", character: "peter-quill", when: "2014", how: "He steals the Orb to sell it, without knowing what is inside.", title: "guardians-of-the-galaxy" },
      { name: "Ronan", character: "ronan", when: "2014", how: "His fighters take the Orb from the Guardians. He was meant to give it to Thanos, but keeps the Stone and puts it in his hammer.", title: "guardians-of-the-galaxy" },
      { name: "The Guardians", when: "2014", how: "They break the hammer, hold the Stone together and use it to destroy Ronan.", title: "guardians-of-the-galaxy" },
      { name: "The Nova Corps", when: "2014 to 2018", how: "The Guardians give it to the police force of Xandar to lock away.", title: "guardians-of-the-galaxy" },
      { name: "Thanos", character: "thanos", when: "2018", how: "He attacks Xandar and takes it. This happens off screen, just before the film starts.", title: "avengers-infinity-war" },
    ],
    fate: "Destroyed by Thanos in 2018. It was the first one he put in the Gauntlet.",
    borrowed: "James Rhodes and Nebula go to Morag in 2014, knock out Peter Quill and take the Orb before he can.",
  },
  {
    slug: "time-stone",
    name: "Time Stone",
    colorName: "Green",
    color: "#12a150",
    heldIn: "Eye of Agamotto",
    power: "Turns time back or forward, traps people in a loop and lets the user look at possible futures.",
    summary: "Agamotto, the Ancient One, Doctor Strange, Thanos",
    holders: [
      { name: "Agamotto", when: "Long ago", how: "The first Sorcerer Supreme makes the Eye to hold the Stone. His order of sorcerers guards it after him.", title: "doctor-strange" },
      { name: "The Ancient One", when: "Until about 2017", how: "She leads the sorcerers at Kamar-Taj, where the Eye is kept. Endgame shows her wearing it in New York in 2012.", title: "avengers-endgame" },
      { name: "Doctor Strange", character: "stephen-strange", when: "About 2017 to 2018", how: "He learns to use the Eye at Kamar-Taj and traps Dormammu in a time loop. Later he wears it as its guardian.", title: "doctor-strange" },
      { name: "Thanos", character: "thanos", when: "2018", how: "Strange gives him the Stone on Titan in return for Tony Stark's life.", title: "avengers-infinity-war" },
    ],
    fate: "Destroyed by Thanos in 2018.",
    borrowed: "Bruce Banner asks the Ancient One for it in 2012. She agrees after he promises to bring it back and tells her that Strange gave his away.",
  },
  {
    slug: "soul-stone",
    name: "Soul Stone",
    colorName: "Orange",
    color: "#ff8a1f",
    heldIn: "None (found on Vormir)",
    power: "Deals with souls, and is the one we learn least about. To get it, a person must give up someone they love. That death cannot be undone.",
    summary: "No owner on Vormir (guarded by Red Skull), Thanos",
    holders: [
      { name: "No owner", when: "Until 2018", how: "The Stone waits on the planet Vormir. Red Skull has been stuck there as its guide since 1945, but can never have it.", title: "avengers-infinity-war" },
      { name: "Thanos", character: "thanos", when: "2018", how: "Gamora knows where it is. He makes her take him there, then throws her off the cliff to earn it.", title: "avengers-infinity-war" },
    ],
    fate: "Destroyed by Thanos in 2018.",
    borrowed: "Natasha Romanoff and Clint Barton go to Vormir in 2014. Natasha gives her life so Clint can bring it back.",
  },
];
