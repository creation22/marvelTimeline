/**
 * The shop's hero filter. Picking a hero shows our products about them, plus
 * Amazon searches for every product type in the second list below.
 *
 * Add a hero: one line. `search` is only needed when the name alone finds the
 * wrong things on Amazon ("Vision", "The Thing").
 */
export interface ShopHero {
  name: string;
  search?: string;
  /** Other words in our product list that mean this hero */
  also?: string[];
  /** LEGO has made sets or minifigures of this hero */
  lego?: boolean;
}

export const SHOP_HEROES: ShopHero[] = [
  { name: "Spider-Man", lego: true },
  { name: "Iron Man", also: ["Tony", "Hulkbuster", "Arc reactor"], lego: true },
  { name: "Captain America", lego: true },
  { name: "Thor", also: ["Mjolnir", "Stormbreaker"], search: "Thor Marvel", lego: true },
  { name: "Hulk", also: ["Hulkbuster", "Maestro"], lego: true },
  { name: "Black Widow", also: ["Natasha"], search: "Black Widow Marvel", lego: true },
  { name: "Hawkeye", also: ["Clint"], search: "Hawkeye Marvel", lego: true },
  { name: "Doctor Doom", also: ["Doom"], lego: true },
  { name: "Doctor Strange", lego: true },
  { name: "Scarlet Witch", also: ["Wanda", "WandaVision"], lego: true },
  { name: "Vision", also: ["WandaVision"], search: "Vision Marvel Avengers", lego: true },
  { name: "Black Panther", also: ["Wakanda"], search: "Black Panther Marvel", lego: true },
  { name: "Winter Soldier", also: ["Bucky"], lego: true },
  { name: "Sam Wilson", also: ["Falcon", "Brave New World"], search: "Sam Wilson Captain America", lego: true },
  { name: "Loki", search: "Loki Marvel", lego: true },
  { name: "Thanos", also: ["Infinity Gauntlet"], lego: true },
  { name: "Wolverine", also: ["Logan", "X-23"], search: "Wolverine Marvel", lego: true },
  { name: "Deadpool", lego: true },
  { name: "Miles Morales", also: ["Miles", "Spider-Verse"], lego: true },
  { name: "Spider-Gwen", also: ["Spider-Verse"], lego: true },
  { name: "Venom", also: ["Venomnibus"], search: "Venom Marvel", lego: true },
  { name: "Carnage", search: "Carnage Marvel", lego: true },
  { name: "Green Goblin", lego: true },
  { name: "Mr. Fantastic", also: ["Fantastic Four", "Reed"], search: "Mister Fantastic", lego: true },
  { name: "Invisible Woman", also: ["Fantastic Four"], search: "Invisible Woman Marvel", lego: true },
  { name: "Human Torch", also: ["Fantastic Four"], search: "Human Torch Marvel", lego: true },
  { name: "The Thing", also: ["Fantastic Four"], search: "The Thing Fantastic Four", lego: true },
  { name: "Silver Surfer", lego: true },
  { name: "Galactus", lego: true },
  { name: "Cyclops", search: "Cyclops X-Men", lego: true },
  { name: "Jean Grey", also: ["Phoenix"], search: "Jean Grey X-Men", lego: true },
  { name: "Storm", search: "Storm X-Men", lego: true },
  { name: "Rogue", search: "Rogue X-Men", lego: true },
  { name: "Gambit", search: "Gambit X-Men", lego: true },
  { name: "Magneto", lego: true },
  { name: "Nightcrawler", search: "Nightcrawler X-Men" },
  { name: "Star-Lord", also: ["Guardians of the Galaxy"], lego: true },
  { name: "Gamora", also: ["Guardians of the Galaxy"], lego: true },
  { name: "Rocket", also: ["Guardians of the Galaxy"], search: "Rocket Raccoon", lego: true },
  { name: "Groot", also: ["Guardians of the Galaxy"], lego: true },
  { name: "Ant-Man", lego: true },
  { name: "Captain Marvel", also: ["Carol", "Marvels 2023"], lego: true },
  { name: "Ms. Marvel", also: ["Kamala", "Marvels 2023"], search: "Ms Marvel Kamala Khan", lego: true },
  { name: "War Machine", search: "War Machine Marvel", lego: true },
  { name: "Daredevil", lego: true },
  { name: "Punisher", search: "Punisher Marvel" },
  { name: "Moon Knight", lego: true },
  { name: "Ghost Rider", search: "Ghost Rider Marvel", lego: true },
  { name: "Blade", search: "Blade Marvel", lego: true },
  { name: "She-Hulk", lego: true },
  { name: "Yelena Belova", also: ["Yelena", "Thunderbolts Marvel"], lego: true },
  { name: "Sentry", also: ["Thunderbolts Marvel"], search: "Sentry Marvel", lego: true },
  { name: "Shang-Chi", lego: true },
  { name: "Agatha Harkness", also: ["Agatha"], lego: true },
  { name: "Kang", search: "Kang the Conqueror", lego: true },
  { name: "Ultron", lego: true },
];

const PRODUCT_TYPES: { label: string; query: (hero: string) => string }[] = [
  { label: "Comics", query: (h) => `${h} graphic novel` },
  { label: "Omnibus", query: (h) => `${h} omnibus hardcover` },
  { label: "Marvel Legends", query: (h) => `${h} Marvel Legends action figure` },
  { label: "Funko Pop!", query: (h) => `${h} Funko Pop vinyl` },
  { label: "LEGO", query: (h) => `${h} LEGO set` },
  { label: "Statues", query: (h) => `${h} statue collectible` },
  { label: "T-shirts", query: (h) => `${h} t-shirt` },
  { label: "Hoodies", query: (h) => `${h} hoodie` },
  { label: "Costumes", query: (h) => `${h} cosplay costume` },
  { label: "Posters", query: (h) => `${h} poster` },
  { label: "Mugs", query: (h) => `${h} mug` },
  { label: "Keychains", query: (h) => `${h} keychain` },
  { label: "Phone cases", query: (h) => `${h} phone case` },
];

export function heroSearches(hero: ShopHero): { label: string; query: string }[] {
  const term = hero.search ?? hero.name;
  return PRODUCT_TYPES.filter((t) => t.label !== "LEGO" || hero.lego).map((t) => ({
    label: t.label,
    query: t.query(term),
  }));
}
