/**
 * Marvel products for the shop on the comics page. Each one opens an Amazon
 * search, so visitors see what is in stock in their country instead of a dead
 * product page.
 *
 * Add a product: copy a line into any category. Make `query` specific enough
 * that the right product comes first. Write your own `note`, and leave out
 * prices: Amazon only allows prices that come from its API.
 */
export interface ShopProduct {
  title: string;
  note: string;
  /** What is searched for on Amazon */
  query: string;
}

export type ShopCategoryId =
  | "doomsday"
  | "graphic-novels"
  | "omnibus"
  | "lego"
  | "figures"
  | "movies"
  | "games"
  | "books"
  | "clothing"
  | "home";

export interface ShopCategory {
  id: ShopCategoryId;
  name: string;
  accent: string;
  products: ShopProduct[];
}

export const SHOP_CATEGORIES: ShopCategory[] = [
  {
    id: "doomsday",
    name: "Before Doomsday",
    accent: "#00c2a8",
    products: [
      { title: "Secret Wars by Jonathan Hickman", note: "Doom rules what is left of the multiverse. Start here.", query: "Secret Wars Jonathan Hickman graphic novel" },
      { title: "Triumph and Torment", note: "Doctor Strange and Doctor Doom go to hell for Doom's mother.", query: "Doctor Strange Doctor Doom Triumph and Torment" },
      { title: "Books of Doom", note: "Victor von Doom's life story, from childhood to the mask.", query: "Fantastic Four Books of Doom Brubaker" },
      { title: "Infamous Iron Man", note: "Doom puts on the Iron Man armour and tries to be a hero.", query: "Infamous Iron Man Bendis graphic novel" },
      { title: "Marvel Legends Doctor Doom", note: "The six-inch figure for your shelf.", query: "Marvel Legends Doctor Doom figure" },
      { title: "Funko Pop! Doctor Doom", note: "Latveria's ruler, only smaller and rounder.", query: "Funko Pop Doctor Doom" },
    ],
  },
  {
    id: "graphic-novels",
    name: "Graphic novels",
    accent: "#e11d2e",
    products: [
      { title: "The Infinity Gauntlet", note: "The original snap, and still the best Thanos story.", query: "Infinity Gauntlet Jim Starlin graphic novel" },
      { title: "Civil War", note: "Iron Man against Captain America, with far more heroes than the film.", query: "Civil War Mark Millar Marvel graphic novel" },
      { title: "Planet Hulk", note: "Hulk as a gladiator, then a king.", query: "Planet Hulk Greg Pak graphic novel" },
      { title: "House of M", note: "Wanda remakes the world. Read it after WandaVision.", query: "House of M Bendis graphic novel" },
      { title: "Daredevil: Born Again", note: "Kingpin takes Matt Murdock's life apart, piece by piece.", query: "Daredevil Born Again Frank Miller graphic novel" },
      { title: "Old Man Logan", note: "Wolverine crosses a ruined America run by villains.", query: "Wolverine Old Man Logan Millar graphic novel" },
      { title: "Marvels", note: "The birth of the heroes, painted by Alex Ross.", query: "Marvels Kurt Busiek Alex Ross graphic novel" },
      { title: "The Vision", note: "An android family moves to the suburbs. It goes badly.", query: "Vision Tom King graphic novel Marvel" },
    ],
  },
  {
    id: "omnibus",
    name: "Omnibus editions",
    accent: "#2b6cff",
    products: [
      { title: "Avengers by Hickman Omnibus", note: "The long road to Secret Wars in one huge hardcover.", query: "Avengers by Jonathan Hickman Omnibus" },
      { title: "Fantastic Four by Hickman Omnibus", note: "Big science fiction about a family that argues.", query: "Fantastic Four by Jonathan Hickman Omnibus" },
      { title: "Immortal Hulk Omnibus", note: "Hulk as a horror story.", query: "Immortal Hulk Omnibus" },
      { title: "Uncanny X-Men Omnibus", note: "Chris Claremont's run, where the modern X-Men begin.", query: "Uncanny X-Men Omnibus Claremont" },
      { title: "Amazing Spider-Man Omnibus", note: "Stan Lee and Steve Ditko, from the very first issue.", query: "Amazing Spider-Man Omnibus Stan Lee Ditko" },
      { title: "Daredevil by Miller Omnibus", note: "Elektra, Bullseye and the Hand.", query: "Daredevil by Frank Miller Klaus Janson Omnibus" },
    ],
  },
  {
    id: "lego",
    name: "LEGO",
    accent: "#ffd400",
    products: [
      { title: "LEGO Avengers Tower", note: "The centrepiece build, with a crowd of minifigures.", query: "LEGO Marvel Avengers Tower" },
      { title: "LEGO Daily Bugle", note: "Spider-Man's world stacked floor by floor.", query: "LEGO Marvel Daily Bugle" },
      { title: "LEGO Sanctum Sanctorum", note: "Doctor Strange's house, with the round window.", query: "LEGO Marvel Sanctum Sanctorum" },
      { title: "LEGO X-Mansion", note: "Xavier's school, ready for class.", query: "LEGO Marvel X-Men X-Mansion" },
      { title: "LEGO Captain America's Shield", note: "A display piece that fills a wall.", query: "LEGO Marvel Captain America Shield" },
      { title: "LEGO Iron Man sets", note: "Armour, helmets and the Hall of Armour.", query: "LEGO Marvel Iron Man" },
    ],
  },
  {
    id: "figures",
    name: "Figures & props",
    accent: "#c8ff00",
    products: [
      { title: "Marvel Legends Iron Man", note: "Plenty of armours to pick from.", query: "Marvel Legends Iron Man figure" },
      { title: "Marvel Legends Spider-Man", note: "Posable enough for every web-swing.", query: "Marvel Legends Spider-Man figure" },
      { title: "Marvel Legends Wolverine", note: "Yellow suit, claws out.", query: "Marvel Legends Wolverine figure" },
      { title: "Infinity Gauntlet prop", note: "Wearable, with lights. Snap with care.", query: "Marvel Legends Infinity Gauntlet electronic" },
      { title: "Captain America's shield prop", note: "Full size, for the wall or a costume.", query: "Marvel Legends Captain America shield full size" },
      { title: "Thor's hammer prop", note: "Find out if you are worthy.", query: "Marvel Legends Mjolnir hammer prop" },
      { title: "Funko Pop! Loki", note: "Variants of a variant.", query: "Funko Pop Loki Marvel" },
      { title: "Funko Pop! Groot", note: "I am Groot.", query: "Funko Pop Groot Marvel" },
    ],
  },
  {
    id: "movies",
    name: "Blu-ray & 4K",
    accent: "#7c3aed",
    products: [
      { title: "Avengers: Endgame", note: "The end of the Infinity Saga, with extras.", query: "Avengers Endgame 4K Blu-ray" },
      { title: "Avengers: Infinity War", note: "Watch it the night before Endgame.", query: "Avengers Infinity War 4K Blu-ray" },
      { title: "Guardians of the Galaxy trilogy", note: "All three mixtapes.", query: "Guardians of the Galaxy trilogy Blu-ray" },
      { title: "Spider-Man films", note: "Homecoming, Far From Home and No Way Home.", query: "Spider-Man Homecoming Far From Home No Way Home Blu-ray" },
      { title: "Black Panther", note: "Wakanda in the best picture quality.", query: "Black Panther 4K Blu-ray Marvel" },
      { title: "X-Men film collection", note: "Catch up on the mutants before Secret Wars.", query: "X-Men movie collection Blu-ray" },
    ],
  },
  {
    id: "games",
    name: "Games",
    accent: "#2b6cff",
    products: [
      { title: "Marvel Champions", note: "A co-op card game. Pick a hero and beat the villain together.", query: "Marvel Champions The Card Game core set" },
      { title: "Splendor: Marvel", note: "Collect the stones before anyone else does.", query: "Splendor Marvel board game" },
      { title: "Marvel Villainous", note: "Everyone plays a villain, with their own way to win.", query: "Marvel Villainous Infinite Power board game" },
      { title: "Marvel United", note: "Quick co-op with great little miniatures.", query: "Marvel United board game" },
      { title: "Marvel Dice Throne", note: "Fast fights, lots of dice.", query: "Marvel Dice Throne" },
      { title: "Marvel's Spider-Man 2", note: "Peter and Miles share New York on PS5.", query: "Marvel's Spider-Man 2 PS5 game" },
      { title: "Marvel's Guardians of the Galaxy", note: "A story game with a great soundtrack.", query: "Marvel's Guardians of the Galaxy video game" },
      { title: "Marvel's Midnight Suns", note: "Turn-based tactics with cards and friendships.", query: "Marvel's Midnight Suns game" },
    ],
  },
  {
    id: "books",
    name: "Books & guides",
    accent: "#e11d2e",
    products: [
      { title: "MCU: An Official Timeline", note: "The big hardcover version of what this site does.", query: "Marvel Cinematic Universe An Official Timeline book" },
      { title: "MCU: The Reign of Marvel Studios", note: "How the films really got made.", query: "MCU The Reign of Marvel Studios book" },
      { title: "Marvel Encyclopedia", note: "Every hero and villain, A to Z.", query: "Marvel Encyclopedia DK" },
      { title: "All of the Marvels", note: "One man read every Marvel comic. This is what he found.", query: "All of the Marvels Douglas Wolk" },
      { title: "Marvel Comics: The Untold Story", note: "The messy history behind the heroes.", query: "Marvel Comics The Untold Story Sean Howe" },
      { title: "How to Draw Comics the Marvel Way", note: "Stan Lee and John Buscema teach the basics.", query: "How to Draw Comics the Marvel Way" },
    ],
  },
  {
    id: "clothing",
    name: "Clothing",
    accent: "#c8ff00",
    products: [
      { title: "Marvel logo T-shirts", note: "The simple classic.", query: "Marvel logo t-shirt official" },
      { title: "Spider-Man hoodies", note: "For swinging in cold weather.", query: "Spider-Man hoodie adult Marvel" },
      { title: "Captain America T-shirts", note: "The shield, front and centre.", query: "Captain America shield t-shirt Marvel" },
      { title: "Doctor Doom T-shirts", note: "Dress for opening night.", query: "Doctor Doom t-shirt Marvel" },
      { title: "Marvel Christmas sweaters", note: "Ugly on purpose.", query: "Marvel ugly Christmas sweater adult" },
      { title: "Marvel socks", note: "The safe gift for any fan.", query: "Marvel socks adult Avengers" },
    ],
  },
  {
    id: "home",
    name: "Home & desk",
    accent: "#ffd400",
    products: [
      { title: "Marvel posters", note: "Comic covers and film art for the wall.", query: "Marvel comics poster wall art" },
      { title: "Marvel mugs", note: "Coffee for long marathons.", query: "Marvel mug Avengers" },
      { title: "Marvel desk lamps", note: "Masks and logos that glow.", query: "Marvel lamp Avengers light" },
      { title: "Marvel throw blankets", note: "For watching all of it in order.", query: "Marvel throw blanket Avengers" },
      { title: "Marvel jigsaw puzzles", note: "A thousand pieces of heroes.", query: "Marvel 1000 piece puzzle" },
      { title: "Marvel wall calendars", note: "Count down to the next film.", query: "Marvel wall calendar 2027" },
    ],
  },
];

export const SHOP_PRODUCT_COUNT = SHOP_CATEGORIES.reduce((n, c) => n + c.products.length, 0);
