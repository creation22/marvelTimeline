export const TRAITS = ["courage", "brains", "heart", "humor", "calm", "loyalty", "rebel", "ambition"] as const;

export type Trait = (typeof TRAITS)[number];

export interface QuizAnswer {
  text: string;
  /** What the answer says about you. The first trait is the main one and picks the stamp on the card. */
  points: Partial<Record<Trait, number>>;
}

export interface QuizQuestion {
  question: string;
  answers: QuizAnswer[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: "Aliens attack your city. What do you do first?",
    answers: [
      { text: "Run in and get people out.", points: { courage: 3, heart: 1 } },
      { text: "Stop, look, and make a plan.", points: { brains: 2, calm: 2 } },
      { text: "Call my team. We go in together.", points: { loyalty: 3, courage: 1 } },
      { text: "Go straight for their leader.", points: { ambition: 2, rebel: 1, courage: 1 } },
    ],
  },
  {
    question: "You find an Infinity Stone. Now what?",
    answers: [
      { text: "Hide it. Nobody should have this much power.", points: { calm: 3, heart: 1 } },
      { text: "Study it. I need to know how it works.", points: { brains: 3, ambition: 1 } },
      { text: "Use it. I know what I would fix.", points: { ambition: 3, rebel: 1 } },
      { text: "Put it on a ring. It looks great on me.", points: { humor: 3, rebel: 1 } },
    ],
  },
  {
    question: "Your best friend joins the other side. What do you do?",
    answers: [
      { text: "Never give up on them. I will bring them back.", points: { loyalty: 3, heart: 1 } },
      { text: "Face them, even if it breaks my heart.", points: { courage: 3, calm: 1 } },
      { text: "Find out why. There is more to this.", points: { brains: 2, heart: 1, calm: 1 } },
      { text: "Listen. Maybe my side is the wrong one.", points: { rebel: 3, heart: 1 } },
    ],
  },
  {
    question: "You are ordered to stay back, but people need help.",
    answers: [
      { text: "I go anyway. Orders can wait.", points: { rebel: 3, courage: 1 } },
      { text: "I find a clever way that breaks no rules.", points: { brains: 3, humor: 1 } },
      { text: "I stay. My team needs to trust me.", points: { loyalty: 2, calm: 2 } },
      { text: "I take over. I should be giving the orders.", points: { ambition: 3, courage: 1 } },
    ],
  },
  {
    question: "What makes you really angry?",
    answers: [
      { text: "Strong people hurting weak people.", points: { heart: 3, courage: 1 } },
      { text: "Someone hurting my family or friends.", points: { loyalty: 3, rebel: 1 } },
      { text: "Being told what I can and cannot do.", points: { rebel: 2, ambition: 2 } },
      { text: "Not much. I stay cool.", points: { calm: 3, humor: 1 } },
    ],
  },
  {
    question: "You can have one power. Which one?",
    answers: [
      { text: "Super strength. I will stand in front.", points: { courage: 3, loyalty: 1 } },
      { text: "The smartest mind on Earth.", points: { brains: 3, calm: 1 } },
      { text: "Feeling and healing other people's pain.", points: { heart: 3, calm: 1 } },
      { text: "Magic that can change anything.", points: { ambition: 2, rebel: 1, humor: 1 } },
    ],
  },
  {
    question: "What would your team say about you?",
    answers: [
      { text: "The funny one.", points: { humor: 3, heart: 1 } },
      { text: "The one who is always there.", points: { loyalty: 3, heart: 1 } },
      { text: "The quiet one who sees everything.", points: { calm: 2, brains: 2 } },
      { text: "The one in charge.", points: { ambition: 3, courage: 1 } },
    ],
  },
  {
    question: "You lost a big fight. What do you do that night?",
    answers: [
      { text: "Make jokes, so nobody sees it hurt.", points: { humor: 3, calm: 1 } },
      { text: "Check that everyone else is okay.", points: { heart: 3, loyalty: 1 } },
      { text: "Build something better for next time.", points: { brains: 3, ambition: 1 } },
      { text: "Go back alone and finish it.", points: { courage: 2, rebel: 2 } },
    ],
  },
  {
    question: "The fighting is over for good. What do you want now?",
    answers: [
      { text: "A quiet house, far away from everyone.", points: { calm: 3, rebel: 1 } },
      { text: "A long table with all my people around it.", points: { loyalty: 2, heart: 1, humor: 1 } },
      { text: "To lead, and build a better world.", points: { ambition: 3, brains: 1 } },
      { text: "The open road and no plan.", points: { rebel: 2, humor: 2 } },
    ],
  },
  {
    question: "To save everyone, one person must give up everything.",
    answers: [
      { text: "It is me. I do not even think about it.", points: { courage: 3, heart: 1 } },
      { text: "It is me, and I go out with a joke.", points: { humor: 3, courage: 1 } },
      { text: "Nobody goes alone. We stand together.", points: { loyalty: 3, heart: 1 } },
      { text: "I do not accept that. I will find another way.", points: { rebel: 2, brains: 2 } },
    ],
  },
];
