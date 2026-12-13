import { SHOP_HEROES, type ShopHero } from "@/data/shop-heroes";
import {
  SHOP_CATEGORIES,
  type ShopCategory,
  type ShopCategoryId,
  type ShopProduct,
} from "@/data/shop-products";

/* ------------------------------------------------------------------ */
/* Product types: a few groups, each with its own categories            */
/* ------------------------------------------------------------------ */

export interface ShopGroup {
  id: string;
  name: string;
  categories: ShopCategoryId[];
}

/** Every category must be in exactly one group, or its products only show under "All" */
export const SHOP_GROUPS: ShopGroup[] = [
  { id: "doomsday", name: "Doomsday", categories: ["doomsday"] },
  {
    id: "comics",
    name: "Comics",
    categories: ["avengers", "spider-man", "x-men", "cosmic", "street", "omnibus", "young"],
  },
  {
    id: "toys",
    name: "Toys & collectibles",
    categories: ["lego", "legends", "funko", "props", "kids", "collecting"],
  },
  { id: "games", name: "Games", categories: ["tabletop", "video-games"] },
  { id: "watch-read", name: "Films & books", categories: ["movies", "books"] },
  { id: "wear", name: "Clothing & bags", categories: ["clothing", "accessories", "costumes"] },
  { id: "home", name: "Home & desk", categories: ["home"] },
];

/** The group a type belongs to. A type is a group id or a category id. */
export function groupOf(type: string | null): ShopGroup | undefined {
  return (
    SHOP_GROUPS.find((g) => g.id === type) ??
    SHOP_GROUPS.find((g) => g.categories.some((id) => id === type))
  );
}

/* ------------------------------------------------------------------ */
/* Products, with the text that search and the hero filter look through */
/* ------------------------------------------------------------------ */

export interface ShopItem {
  product: ShopProduct;
  category: ShopCategory;
  /** What the search box looks through */
  text: string;
  /** Without the category name, or every "X-Men & Deadpool" comic would be about Deadpool */
  about: string;
}

/** "Spider-Man", "spiderman" and "spider man" should all find the same things */
export const simplify = (text: string) => text.toLowerCase().replace(/[^a-z0-9 ]/g, "");

/** One product from each category in turn, so the full list opens with a mix */
export const ALL_ITEMS: ShopItem[] = Array.from(
  { length: Math.max(...SHOP_CATEGORIES.map((c) => c.products.length)) },
  (_, i) =>
    SHOP_CATEGORIES.filter((c) => i < c.products.length).map((category) => {
      const product = category.products[i];
      const about = simplify(`${product.title} ${product.note} ${product.query}`);
      return { product, category, about, text: `${about} ${simplify(category.name)}` };
    })
).flat();

/* ------------------------------------------------------------------ */
/* Heroes                                                               */
/* ------------------------------------------------------------------ */

/** The hero's name in the page address: "Mr. Fantastic" is mr-fantastic */
export const heroId = (hero: ShopHero) => hero.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function findHero(id: string | null): ShopHero | undefined {
  return SHOP_HEROES.find((h) => heroId(h) === id);
}

/** The hero a search is about: "iron", "iron man" and "iron man mug" are Iron Man */
export function heroInSearch(words: string[]): ShopHero | undefined {
  const typed = words.join("");
  if (typed.length < 3) return undefined;
  return SHOP_HEROES.find(({ name }) => {
    const hero = simplify(name).replace(/ /g, "");
    return hero.startsWith(typed) || typed.includes(hero);
  });
}

/** Whole words only, so Storm does not bring up Stormbreaker */
function isAbout(item: ShopItem, hero: ShopHero): boolean {
  const text = ` ${item.about} `;
  return [hero.name, ...(hero.also ?? [])].some((term) => {
    const word = simplify(term);
    return text.includes(` ${word} `) || text.includes(` ${word}s `);
  });
}

/* ------------------------------------------------------------------ */
/* Filtering and sorting                                                */
/* ------------------------------------------------------------------ */

/** Without one, the list keeps the mix from ALL_ITEMS */
export const SHOP_SORTS = [
  { id: "az", label: "Name, A to Z" },
  { id: "za", label: "Name, Z to A" },
  { id: "type", label: "Product type" },
];

/** Matches for the search and hero only: the type buttons count these */
export function findItems(words: string[], hero?: ShopHero): ShopItem[] {
  return ALL_ITEMS.filter(
    (item) => words.every((w) => item.text.includes(w)) && (!hero || isAbout(item, hero))
  );
}

export function inType(item: ShopItem, type: string | null): boolean {
  if (type === null || item.category.id === type) return true;
  return !!SHOP_GROUPS.find((g) => g.id === type)?.categories.includes(item.category.id);
}

/** "The Avengers" sorts under A */
const sortName = (item: ShopItem) => item.product.title.replace(/^(The|A) /, "");

export function sortItems(items: ShopItem[], sort: string): ShopItem[] {
  switch (sort) {
    case "az":
      return [...items].sort((a, b) => sortName(a).localeCompare(sortName(b), "en"));
    case "za":
      return [...items].sort((a, b) => sortName(b).localeCompare(sortName(a), "en"));
    case "type":
      return [...items].sort(
        (a, b) => SHOP_CATEGORIES.indexOf(a.category) - SHOP_CATEGORIES.indexOf(b.category)
      );
    default:
      return items;
  }
}
