/**
 * "Shop by hero" on the comics page. Every hero gets the same list of product
 * types, and the Amazon searches are built from the two lists below.
 *
 * Add a hero: one line. `search` is only needed when the name alone finds the
 * wrong things ("Vision", "The Thing").
 */
export interface ShopHero {
  name: string;
  search?: string;
  /** LEGO has made sets or minifigures of this hero */
  lego?: boolean;
}

export const SHOP_HEROES: ShopHero[] = [
  { name: "Spider-Man", lego: true },
  { name: "Iron Man", lego: true },
  { name: "Captain America", lego: true },
  { name: "Thor", search: "Thor Marvel", lego: true },
  { name: "Hulk", lego: true },
  { name: "Black Widow", search: "Black Widow Marvel", lego: true },
  { name: "Hawkeye", search: "Hawkeye Marvel", lego: true },
  { name: "Doctor Doom", lego: true },
  { name: "Doctor Strange", lego: true },
  { name: "Scarlet Witch", lego: true },
  { name: "Vision", search: "Vision Marvel Avengers", lego: true },
  { name: "Black Panther", search: "Black Panther Marvel", lego: true },
  { name: "Winter Soldier", lego: true },
  { name: "Sam Wilson", search: "Sam Wilson Captain America", lego: true },
  { name: "Loki", search: "Loki Marvel", lego: true },
  { name: "Thanos", lego: true },
  { name: "Wolverine", search: "Wolverine Marvel", lego: true },
  { name: "Deadpool", lego: true },
  { name: "Miles Morales", lego: true },
  { name: "Spider-Gwen", lego: true },
  { name: "Venom", search: "Venom Marvel", lego: true },
  { name: "Carnage", search: "Carnage Marvel", lego: true },
  { name: "Green Goblin", lego: true },
  { name: "Mr. Fantastic", search: "Mister Fantastic", lego: true },
  { name: "Invisible Woman", search: "Invisible Woman Marvel", lego: true },
  { name: "Human Torch", search: "Human Torch Marvel", lego: true },
  { name: "The Thing", search: "The Thing Fantastic Four", lego: true },
  { name: "Silver Surfer", lego: true },
  { name: "Galactus", lego: true },
  { name: "Cyclops", search: "Cyclops X-Men", lego: true },
  { name: "Jean Grey", search: "Jean Grey X-Men", lego: true },
  { name: "Storm", search: "Storm X-Men", lego: true },
  { name: "Rogue", search: "Rogue X-Men", lego: true },
  { name: "Gambit", search: "Gambit X-Men", lego: true },
  { name: "Magneto", lego: true },
  { name: "Nightcrawler", search: "Nightcrawler X-Men" },
  { name: "Star-Lord", lego: true },
  { name: "Gamora", lego: true },
  { name: "Rocket", search: "Rocket Raccoon", lego: true },
  { name: "Groot", lego: true },
  { name: "Ant-Man", lego: true },
  { name: "Captain Marvel", lego: true },
  { name: "Ms. Marvel", search: "Ms Marvel Kamala Khan", lego: true },
  { name: "War Machine", search: "War Machine Marvel", lego: true },
  { name: "Daredevil", lego: true },
  { name: "Punisher", search: "Punisher Marvel" },
  { name: "Moon Knight", lego: true },
  { name: "Ghost Rider", search: "Ghost Rider Marvel", lego: true },
  { name: "Blade", search: "Blade Marvel", lego: true },
  { name: "She-Hulk", lego: true },
  { name: "Yelena Belova", lego: true },
  { name: "Sentry", search: "Sentry Marvel", lego: true },
  { name: "Shang-Chi", lego: true },
  { name: "Agatha Harkness", lego: true },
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
