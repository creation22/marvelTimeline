import { RELEASE_DATES } from "@/data/doomsday";

export interface WatchPick {
  title: string;
  /** Catalog entries this covers; Loki is one per season. The first one supplies the poster. */
  entries: { slug: string; label?: string }[];
  length: string;
  why: string;
}

/** Endgame and Loki first: the two titles Joe Russo named. */
export const START_HERE: WatchPick[] = [
  {
    title: "Avengers Endgame: Encore",
    entries: [{ slug: "avengers-endgame" }],
    length: "2019 film, 2026 cut, about 3 hours",
    why: "Joe Russo called seeing it again \u201crequired viewing\u201d for the story in Doomsday. Encore is the newer cut on Disney+, with about four extra minutes. Stay until the very end.",
  },
  {
    title: "Loki",
    entries: [
      { slug: "loki-s1", label: "Season 1" },
      { slug: "loki-s2", label: "Season 2" },
    ],
    length: "2 seasons, 12 episodes, about 10 hours",
    why: "The show that explains how the multiverse works. Tom Hiddleston is in the Doomsday cast too.",
  },
];

export const FOR_DOOM: WatchPick = {
  title: "The Fantastic Four: First Steps",
  entries: [{ slug: "fantastic-four-first-steps" }],
  length: "2025 film, 1h 54m",
  why: "In the comics, Doom\u2019s story starts with this family and his grudge against Reed Richards. All four are in the Doomsday cast. Do not leave when the credits start.",
};

export interface FaqItem {
  /** Set when another part of the page links to this answer. */
  id?: string;
  q: string;
  a: string;
  source: { href: string; label: string };
}

export const DOOM_FAQ: FaqItem[] = [
  {
    q: "Is Doctor Doom Tony Stark?",
    a: "No. The same actor plays both, but they are different people. Marvel Studios boss Kevin Feige was asked if Doom is another version of Stark and said: \u201cThe answer is no. He\u2019s Victor Von Doom.\u201d",
    source: {
      href: "https://www.yahoo.com/entertainment/articles/kevin-feige-says-doctor-doom-224703983.html",
      label: "Kevin Feige, November 2026",
    },
  },
  {
    q: "Who plays Doctor Doom in Avengers: Doomsday?",
    a: "Robert Downey Jr. He was revealed on stage at San Diego Comic-Con in July 2024. He played Tony Stark, also known as Iron Man, from 2008 to 2019.",
    source: {
      href: "https://www.marvel.com/articles/live-events/sdcc-2024-robert-downey-jr-doom-avengers-doomsday-marvel-studios-hall-h-panel",
      label: "Marvel, July 2024",
    },
  },
  {
    q: "Is Doctor Doom a villain?",
    a: "Mostly, yes. In the comics he is the Fantastic Four\u2019s greatest enemy. But he also rules a country, often thinks he is doing the right thing, and has even spent time as a hero. In the Doomsday trailers he fights Thor.",
    source: { href: "https://en.wikipedia.org/wiki/Doctor_Doom", label: "Doctor Doom on Wikipedia" },
  },
  {
    q: "Is Doctor Doom stronger than Thanos?",
    a: "It depends on what each of them is holding. Thanos has more raw strength. Doom has his armor, his science and his magic. In the comic Secret Wars (2015), Doom has the power of a god and beats Thanos easily, but Thanos does not have the Infinity Gauntlet in that fight. They have not fought in the films.",
    source: { href: "https://en.wikipedia.org/wiki/Secret_Wars_(2015_comic_book)", label: "Secret Wars on Wikipedia" },
  },
  {
    q: "Why does Doctor Doom wear a mask?",
    a: "In the comics, a machine he built blew up and scarred his face. He hides it behind the mask. Writers disagree on how bad the scars are: co-creator Jack Kirby thought it was one small mark that Doom was too proud to live with.",
    source: { href: "https://en.wikipedia.org/wiki/Doctor_Doom", label: "Doctor Doom on Wikipedia" },
  },
  {
    id: "release-dates",
    q: "When does Avengers: Doomsday open?",
    a: `It opens on ${RELEASE_DATES.map((r) => `${r.date} in ${r.places}`).join("; ")}. For other countries, check your local cinema.`,
    source: { href: "https://www.marvel.com/movies/avengers-doomsday", label: "Marvel, US date" },
  },
];
