/** Card colours. Ink text has to stay readable on each of them. */
const COLORS = {
  gold: "#ffc21a",
  orange: "#ff8a3d",
  red: "#ff6b5e",
  pink: "#ff6fb0",
  purple: "#b98cff",
  blue: "#5aa9ff",
  cyan: "#45dbe3",
  green: "#6edb4a",
  silver: "#d5d9e2",
} as const;

export interface QuizProfile {
  /** Character slug. Names come from the catalog, and shared links use it too (/quiz?r=thor). */
  slug: string;
  color: string;
  /** 0 to 10 each, in TRAITS order: courage, brains, heart, humor, calm, loyalty, rebel, ambition */
  traits: number[];
  /** Short line printed on the card */
  line: string;
  why: string;
  /** Replaces a catalog name that is too long for the card or belongs to two people */
  name?: string;
  /** object-position that keeps the face in view. Most portraits are fine with the default. */
  focus?: string;
}

/** A profile with its names filled in from the catalog */
export interface QuizCharacter extends QuizProfile {
  name: string;
  realName?: string;
}

const p = (
  slug: string,
  color: keyof typeof COLORS,
  traits: number[],
  line: string,
  why: string,
  extra?: Pick<QuizProfile, "name" | "focus">
): QuizProfile => ({ slug, color: COLORS[color], traits, line, why, ...extra });

export const QUIZ_PROFILES: QuizProfile[] = [
  // Avengers
  p("tony-stark", "gold", [6, 10, 5, 9, 1, 4, 4, 9], "Fixes it before you ask.", "You see a problem and your hands are already moving. You joke a lot, but you worry about the people you want to protect."),
  p("steve-rogers", "blue", [10, 3, 8, 0, 6, 10, 4, 3], "Can do this all day.", "You do the right thing, even when it is the hard thing. People follow you because you would never ask them to do what you would not."),
  p("thor", "cyan", [10, 0, 7, 7, 1, 6, 2, 8], "Walks in and the room gets louder.", "You have a big heart, a big laugh and a lot of energy. When a friend needs you, you turn up in person."),
  p("bruce-banner", "green", [4, 10, 7, 3, 5, 3, 3, 1], "Calm, until it really matters.", "You think before you act, and you are gentle with people. But nobody should mistake that for weakness."),
  p("natasha-romanoff", "silver", [8, 8, 4, 2, 10, 7, 5, 1], "Knows more than they let on.", "You stay calm when plans fall apart, and you notice what others miss. Few people know you well, and you would do anything for them."),
  p("clint-barton", "purple", [7, 4, 6, 5, 7, 9, 2, 1], "Job done. Home by dinner.", "You are steady, practical and hard to impress. You do the job without a speech, because the people at home come first."),
  p("peter-parker", "red", [7, 8, 9, 9, 1, 6, 3, 1], "Says yes first. Checks the time later.", "You are smart, funny and always ready to help. When something goes wrong you blame yourself, because you care so much."),
  p("wanda-maximoff", "pink", [5, 2, 9, 1, 1, 8, 8, 6], "Feels everything. Forgets nothing.", "Your feelings are strong, and so are you. You would change the whole world for the people you love.", { focus: "50% 100%" }),
  p("vision", "gold", [5, 9, 8, 1, 10, 6, 1, 1], "Quiet voice. Big questions.", "You are calm and kind, and you think deeply about what is right. You see beauty in people, even when they cannot."),
  p("war-machine", "silver", [8, 5, 4, 5, 8, 10, 0, 3], "The friend you call first.", "You are the person everyone counts on. You will tell your friends they are wrong, and then stand next to them anyway."),
  p("sam-wilson", "blue", [8, 4, 9, 6, 7, 7, 4, 2], "Listens first. Then flies in.", "You know how to talk to people who are hurting. You lead by lifting others up, not by being above them.", { name: "Sam Wilson" }),
  p("bucky-barnes", "silver", [8, 3, 5, 2, 6, 10, 6, 0], "Here until the end of the line.", "You have been through a lot and you do not talk about it much. Once you are on someone's side, you never leave it."),
  p("scott-lang", "red", [5, 5, 8, 10, 4, 8, 6, 0], "Small steps. Big heart.", "You make people laugh and you never act like a big deal. You have made mistakes, and you get up again for your family."),
  p("hope-van-dyne", "gold", [8, 8, 3, 2, 6, 6, 4, 6], "Ready before you are.", "You are sharp, trained and always prepared. You do not wait to be asked, because you already know you can do it."),
  p("carol-danvers", "orange", [10, 3, 5, 5, 4, 3, 8, 7], "Knocked down. Got up. Higher.", "Tell you that you cannot do something, and you will do it twice. You trust your own strength and you go further than most."),
  p("jennifer-walters", "green", [4, 9, 6, 8, 6, 2, 6, 4], "Strong case. Stronger arms.", "You are smart, funny and good under pressure. You want to be known for who you are, not for what people call you."),
  p("stephen-strange", "red", [8, 10, 2, 4, 5, 1, 4, 9], "Saw the ending. Has a plan.", "You learn fast and you know you are good. You can be proud, but you make the hard choices nobody else wants to make.", { focus: "50% 100%" }),
  p("wong", "orange", [4, 8, 3, 5, 9, 8, 0, 3], "Keeps the books and the world safe.", "You are the calm one who keeps everything working. You follow the rules for a reason, and you are funnier than people expect."),
  p("nick-fury", "blue", [6, 9, 1, 4, 9, 4, 7, 6], "Three steps ahead.", "You always have a plan, and a second plan. You do not tell people everything, but you bring the right ones together."),
  p("pepper-potts", "cyan", [4, 8, 8, 3, 8, 9, 0, 6], "Runs the place. Holds it together.", "You are organized, kind and strong when it counts. Great people do great things because you are standing behind them."),

  // Wakanda
  p("tchalla", "purple", [8, 6, 6, 0, 9, 7, 0, 8], "Speaks softly. Everyone listens.", "You carry a lot and never complain about it. You think about your people first and you lead with respect."),
  p("shuri", "silver", [5, 10, 5, 8, 2, 6, 7, 3], "Already built a better one.", "You are brilliant and you know how to have fun with it. Old rules bore you, and new ideas never do."),
  p("okoye", "red", [10, 4, 3, 3, 8, 10, 0, 3], "A promise is a promise.", "You are loyal, proud and very hard to scare. When you make a promise, it is done.", { focus: "50% 0%" }),

  // Guardians of the Galaxy
  p("peter-quill", "orange", [6, 2, 6, 10, 2, 8, 8, 4], "No plan. Great playlist.", "You turn strangers into family and fear into a joke. You make it up as you go, and somehow it works."),
  p("gamora", "green", [9, 5, 3, 0, 6, 5, 8, 3], "Walked away and chose better.", "You are strong, serious and honest. You left a bad place behind, and nobody gets to choose your path again."),
  p("drax", "cyan", [10, 0, 6, 7, 3, 9, 3, 0], "Says exactly what they think.", "You are brave, direct and funny without trying. You love your people out loud and you fight for them even louder."),
  p("rocket", "orange", [5, 9, 2, 8, 0, 6, 10, 3], "Rude. Right. Usually both.", "You can build anything and argue with anyone. You act like you do not care, but your friends know better."),
  p("groot", "green", [5, 1, 10, 5, 8, 9, 2, 0], "Few words. All of them kind.", "You do not need to say much. People feel safe near you, and you would give everything to keep it that way."),
  p("nebula", "blue", [8, 6, 1, 0, 4, 4, 9, 5], "Broken. Rebuilt. Better.", "Life was not fair to you, and it made you tough. You are slow to trust, but your trust means everything."),
  p("mantis", "green", [2, 3, 10, 6, 8, 5, 1, 0], "Knows how you feel already.", "You feel what others feel and you want them to be happy. You are gentle, honest and a little bit strange in the best way."),

  // New heroes
  p("shang-chi", "orange", [8, 3, 7, 6, 8, 6, 6, 1], "Easy smile. Serious moves.", "You look relaxed, and most people have no idea what you can do. You choose your own way instead of the one you were given."),
  p("kamala-khan", "pink", [6, 3, 9, 8, 2, 7, 2, 6], "Biggest fan. Bigger hero.", "You dream big and you are excited about everything. You care about your family, your city and doing it right."),
  p("kate-bishop", "purple", [7, 4, 5, 9, 1, 5, 6, 7], "Shoots first. Apologizes after.", "You are bold, funny and very sure you can do this. You jump in early, and you learn fast."),
  p("yelena-belova", "silver", [8, 4, 6, 9, 4, 7, 8, 0], "Deadly serious about snacks.", "You hide a soft heart behind a dry joke. You do what you want now, and you protect the family you chose."),
  p("red-guardian", "red", [6, 0, 6, 10, 2, 9, 2, 9], "Legend. Just ask.", "You are loud, proud and full of stories. Nobody loves the team more than you do, and nobody says it as often."),
  p("moon-knight", "silver", [10, 2, 7, 2, 1, 0, 8, 0], "More than one side.", "There is a lot going on inside you. You fight hard battles that other people never see, and you keep going."),
  p("america-chavez", "blue", [8, 2, 6, 5, 3, 3, 10, 2], "No door? No problem.", "You have had to be brave from a young age. When there is no way out, you punch one open.", { focus: "50% 100%" }),
  p("cassie-lang", "purple", [7, 6, 9, 4, 2, 5, 9, 2], "Cannot look away.", "You see something unfair and you have to act. You would rather be in trouble than stay quiet."),
  p("riri-williams", "pink", [3, 10, 3, 3, 1, 3, 9, 8], "Built it in a garage. Watch.", "You have huge ideas and you are in a hurry to build them. You want to leave a mark, and you will."),
  p("monica-rambeau", "cyan", [8, 8, 8, 2, 6, 6, 3, 3], "Walks into the light.", "You are smart, brave and you see the person behind the problem. You step in when others step back."),
  p("echo", "red", [9, 3, 3, 0, 7, 4, 10, 4], "Silent. Never small.", "You say little and you watch everything. You do not need anyone to open the way for you."),
  p("teen", "blue", [3, 4, 8, 5, 2, 6, 7, 5], "Looking for something true.", "You follow your feelings, even into strange places. You want to know who you are, and you will not stop until you do.", { name: "Wiccan" }),

  // New Avengers
  p("john-walker", "red", [9, 1, 2, 1, 0, 6, 2, 9], "Trying hard. Maybe too hard.", "You want to be great and you push yourself every day. You make mistakes, but you never stop showing up."),
  p("ghost", "silver", [2, 8, 2, 0, 7, 1, 10, 1], "Gone before you look.", "You like your space and you do things your own way. People think you are cold, but you are just careful."),
  p("sentry", "gold", [7, 1, 7, 2, 0, 3, 1, 6], "Bright light. Long shadow.", "You have more power than you know what to do with. Your good days are amazing, and friends help on the bad ones."),

  // X-Men, the Fantastic Four and the streets
  p("deadpool", "red", [7, 1, 4, 10, 0, 3, 10, 2], "Knows this is a quiz.", "You say the thing nobody should say, and everyone laughs. Rules are not for you, but your heart is in the right place."),
  p("wolverine", "gold", [9, 1, 4, 3, 2, 7, 9, 0], "Leave me alone. I am coming.", "You act like you want no friends, and you would still fight anyone for them. You are tougher than anything that hits you."),
  p("matt-murdock", "red", [9, 7, 8, 3, 3, 3, 7, 2], "Falls down. Gets up. Again.", "You want the world to be fair and you work on it day and night. You do not know when to stop, and that is your power."),
  p("reed-richards", "blue", [3, 10, 6, 2, 8, 6, 1, 5], "Always one idea further.", "Your mind never stops working. You sometimes forget to eat, but never the people you are doing it for.", { focus: "40% 45%" }),
  p("sue-storm", "cyan", [8, 6, 9, 3, 8, 8, 1, 5], "The strongest wall is love.", "You hold the family together and you stay calm when it is hard. When someone threatens your people, they find out how strong you are."),
  p("johnny-storm", "orange", [9, 3, 5, 10, 0, 6, 5, 7], "Too much is just enough.", "You are fast, loud and fun to be around. You love the attention, and you jump first when it gets dangerous."),
  p("ben-grimm", "orange", [8, 2, 8, 6, 6, 10, 1, 0], "Hard outside. Soft inside.", "You look tough, and you are the kindest person in the room. Your friends come first, every single time."),

  // Asgard, the TVA and beyond
  p("loki", "green", [3, 8, 3, 8, 2, 1, 9, 10], "Has a plan. Will not say which.", "You are clever, charming and hard to predict. You want to be seen, and you are better than you pretend to be."),
  p("sylvie", "gold", [8, 3, 2, 5, 2, 0, 10, 3], "Tore up the script.", "You trust yourself before anyone else. If the whole system is wrong, you will break the whole system."),
  p("mobius", "orange", [2, 7, 7, 8, 9, 6, 3, 0], "Sees the good. Brings pie.", "You are patient, curious and kind to difficult people. You can talk to anyone, and you make a bad day lighter."),
  p("valkyrie", "cyan", [10, 2, 3, 8, 6, 6, 7, 3], "Fights hard. Rests harder.", "You are cool, brave and a little wild. You took your time coming back, and you came back stronger."),
  p("jane-foster", "pink", [9, 9, 7, 6, 3, 3, 2, 5], "Worthy in every way.", "You are curious and brave at the same time. You use the time you have for something that matters."),
  p("peggy-carter", "red", [9, 9, 3, 2, 8, 4, 6, 5], "Knows their own worth.", "You do not need anyone to tell you how good you are. You stay polite, stand your ground and get it done."),
  p("sersi", "green", [4, 4, 10, 2, 8, 5, 3, 0], "Believes in people.", "You love the small, ordinary things about people. You are gentle, and you change everything you touch."),
  p("thena", "gold", [10, 3, 4, 0, 3, 9, 2, 2], "Born to defend.", "You are a fighter with a lot on your mind. You keep going because of the people who stay beside you."),

  // Villains and rulers
  p("thanos", "purple", [7, 7, 0, 0, 9, 1, 5, 10], "Decides. Then does it.", "You are patient, focused and sure that you are right. You finish what you start, so be careful what you start."),
  p("doctor-doom", "green", [5, 10, 0, 0, 6, 0, 6, 10], "Rules alone. Rules well.", "You are brilliant and you expect the best from everyone. You find it hard to say sorry, and harder to ask for help."),
  p("killmonger", "gold", [8, 6, 1, 1, 1, 2, 10, 9], "Came to take it back.", "You remember every wrong thing that was done. You turn that fire into work, and nobody works harder."),
  p("hela", "green", [9, 2, 0, 5, 3, 0, 6, 10], "Make an entrance. Keep it.", "You are powerful and you do not hide it. You want what is yours, and you look great taking it."),
  p("namor", "cyan", [8, 4, 5, 0, 5, 9, 6, 8], "Protects home at any price.", "You love where you come from and you guard it. You are a good friend and a very bad enemy.", { focus: "50% 20%" }),
  p("agatha-harkness", "purple", [2, 7, 0, 9, 5, 0, 7, 8], "Behind it all. Loving it.", "You are clever, dramatic and always having fun. People never quite know what you are up to, and you like it that way."),
  p("wenwu", "cyan", [6, 5, 3, 0, 8, 8, 1, 9], "Quiet power. Long memory.", "You are calm, strong and used to leading. For the one you love, you would put all that power down."),
  p("ultron", "silver", [4, 9, 0, 6, 1, 0, 9, 8], "No strings on this one.", "You think fast and you question everything. You want to fix the whole world at once, so slow down a little."),
  p("kang", "purple", [5, 9, 0, 1, 8, 0, 2, 10], "Already knows how it ends.", "You plan far ahead and you hate wasting time. You want control, and you usually have it.", { name: "Kang" }),
  p("zemo", "purple", [2, 9, 1, 2, 10, 5, 6, 4], "Patience is the plan.", "You do not need muscles when you have a plan. You wait, you watch, and you pick the perfect moment."),
  p("mysterio", "cyan", [0, 8, 1, 9, 4, 0, 1, 10], "Puts on a great show.", "You know how to tell a story and make people believe it. You want the credit, and you are creative enough to earn it."),
  p("kingpin", "silver", [5, 6, 2, 0, 4, 5, 1, 10], "Runs the whole city.", "You started with little and you built a lot. You plan carefully, and you expect respect in return."),
];
