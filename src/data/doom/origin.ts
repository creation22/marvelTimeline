/** Doctor Doom's origin as the comics tell it. Comics only: nothing here is a claim about the film. */

interface Source {
  label: string;
  href: string;
}

export interface OriginStep {
  place: string;
  title: string;
  story: string[];
  /** Where comics tell this step in different ways. */
  versions?: string;
  sources: Source[];
}

const WIKIPEDIA: Source = { label: "Wikipedia", href: "https://en.wikipedia.org/wiki/Doctor_Doom" };
const NERDIST: Source = {
  label: "Nerdist",
  href: "https://nerdist.com/article/doctor-doom-complete-marvel-comics-history/",
};
const INVERSE: Source = {
  label: "Inverse",
  href: "https://www.inverse.com/entertainment/doctor-doom-mravel-comics-history-origin-explained",
};
const SLASHFILM: Source = {
  label: "SlashFilm",
  href: "https://www.slashfilm.com/2328174/doctor-doom-marvel-character-explained/",
};

export const originSteps: OriginStep[] = [
  {
    place: "Latveria",
    title: "He loses both parents",
    story: [
      "Victor von Doom is born to a Romani family in Latveria, a small kingdom with a cruel baron. His mother, Cynthia, is a witch. She dies when he is very young.",
      "His father, Werner, is a healer. When he cannot save the baron's wife, he has to run. He takes Victor into the freezing wild and dies of the cold.",
    ],
    versions: "How Cynthia dies changes. In Books of Doom, she summons a demon she cannot control.",
    sources: [WIKIPEDIA, NERDIST, INVERSE],
  },
  {
    place: "Empire State University",
    title: "He meets Reed Richards",
    story: [
      "Victor grows up to be a brilliant inventor and wins a scholarship in America. There he meets the one student as clever as he is: Reed Richards, who will later lead the Fantastic Four.",
    ],
    sources: [WIKIPEDIA, NERDIST],
  },
  {
    place: "The lab",
    title: "The machine blows up",
    story: [
      "Victor believes his mother's soul is trapped in Hell. He builds a machine to reach her. Reed spots a mistake in the plans, but Victor is too proud to listen.",
      "The machine explodes and scars his face. The university throws him out. He blames Reed.",
    ],
    versions:
      "The size of the scar changes. Artist Jack Kirby, who helped create Doom, pictured one tiny mark that Victor could not bear to see.",
    sources: [WIKIPEDIA, NERDIST, SLASHFILM],
  },
  {
    place: "Tibet",
    title: "He puts on the mask",
    story: [
      "Monks take him in and teach him magic. With their help he makes a suit of armor and an iron mask. From then on he calls himself Doctor Doom.",
    ],
    versions:
      "In John Byrne's 1985 comic, Victor puts the mask on while the metal is still hot. That ruins his face, not the explosion.",
    sources: [WIKIPEDIA, INVERSE, SLASHFILM],
  },
  {
    place: "Latveria again",
    title: "He takes the throne",
    story: [
      "Doom goes home, throws out the baron and makes himself ruler. The boy who had to run from Latveria now owns it.",
      "He cares about his people, but nobody is allowed to tell him no.",
    ],
    versions: "Some tellings say he kills the baron. Others only say he leads a revolution.",
    sources: [WIKIPEDIA, NERDIST, INVERSE],
  },
];

export const originSource: Source = WIKIPEDIA;

export const fatherSource: Source = {
  label: "Source: 9to5Marvel, 12 Nov 2026",
  href: "https://www.9to5marvel.com/doctor-doom-gothic-russo-avengers-doomsday/",
};
