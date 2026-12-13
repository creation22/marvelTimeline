"use client";

import { useState } from "react";
import {
  Archive,
  Backpack,
  Bike,
  Blocks,
  BookOpen,
  Bug,
  Clapperboard,
  Dices,
  Dna,
  Gamepad2,
  Gem,
  Lamp,
  Library,
  Moon,
  Package,
  PartyPopper,
  PersonStanding,
  Rocket,
  Shield,
  Shirt,
  Skull,
  Smile,
  type LucideIcon,
} from "lucide-react";
import { SHOP_HEROES } from "@/data/shop-heroes";
import {
  SHOP_CATEGORIES,
  SHOP_PRODUCT_COUNT,
  type ShopCategory,
  type ShopCategoryId,
  type ShopProduct,
} from "@/data/shop-products";
import {
  AMAZON_DISCLOSURE,
  AMAZON_STORE_IDS,
  AMAZON_STORES,
  amazonRel,
  amazonSearchUrl,
  isAffiliate,
  setAmazonStore,
  useAmazonStore,
} from "@/lib/amazon";
import { cn } from "@/lib/utils";
import { ShopByHero } from "./ShopByHero";

/** Our own icons: Amazon's photos may only be shown through its API */
const CATEGORY_ICON: Record<ShopCategoryId, LucideIcon> = {
  doomsday: Skull,
  avengers: Shield,
  "spider-man": Bug,
  "x-men": Dna,
  cosmic: Rocket,
  street: Moon,
  omnibus: Library,
  young: Smile,
  lego: Blocks,
  legends: PersonStanding,
  funko: Package,
  props: Gem,
  tabletop: Dices,
  "video-games": Gamepad2,
  movies: Clapperboard,
  books: BookOpen,
  clothing: Shirt,
  accessories: Backpack,
  home: Lamp,
  collecting: Archive,
  kids: Bike,
  costumes: PartyPopper,
};

interface ShopItem {
  product: ShopProduct;
  category: ShopCategory;
  /** Everything the page's search box can match */
  text: string;
}

/** "Spider-Man", "spiderman" and "spider man" should all find the same things */
const simplify = (text: string) => text.toLowerCase().replace(/[^a-z0-9 ]/g, "");

/** One product from each category in turn, so "All" opens with a mix */
const ALL_PRODUCTS: ShopItem[] = Array.from(
  { length: Math.max(...SHOP_CATEGORIES.map((c) => c.products.length)) },
  (_, i) =>
    SHOP_CATEGORIES.filter((c) => i < c.products.length).map((category) => {
      const product = category.products[i];
      return {
        product,
        category,
        text: simplify(`${product.title} ${product.note} ${product.query} ${category.name}`),
      };
    })
).flat();

const FIRST_SHOWN = 12;
const SHOW_MORE = 48;

/** The hero a search is about: "iron", "iron man" and "iron man mug" are Iron Man */
function heroInSearch(words: string[]): string | undefined {
  const typed = words.join("");
  if (typed.length < 3) return undefined;
  return SHOP_HEROES.find(({ name }) => {
    const hero = simplify(name).replace(/ /g, "");
    return hero.startsWith(typed) || typed.includes(hero);
  })?.name;
}

const CHIP =
  "shrink-0 whitespace-nowrap border-2 border-[var(--pt-ink)] px-3 py-2 text-[11px] font-bold transition-colors";
const chipColor = (on: boolean) =>
  on ? "bg-[var(--pt-ink)] text-white" : "bg-white text-[var(--pt-ink)] hover:bg-[var(--pt-lime)]";

/**
 * Marvel products on Amazon. Products live in src/data/shop-products.ts, and
 * the Associates tags in src/lib/amazon.ts.
 */
export function MarvelShop({ query }: { query: string }) {
  const store = useAmazonStore();
  const [category, setCategory] = useState<ShopCategoryId | "all">("all");

  // The page's search box covers the whole shop, whichever category is open
  const words = simplify(query).split(" ").filter(Boolean);
  const searching = words.length > 0;
  const matches = ALL_PRODUCTS.filter((item) =>
    searching
      ? words.every((word) => item.text.includes(word))
      : category === "all" || item.category.id === category
  );
  const foundHero = searching ? heroInSearch(words) : undefined;

  // "Show more" belongs to one list: a new category or search starts short again
  const list = searching ? `search ${words.join(" ")}` : category;
  const [more, setMore] = useState({ list, extra: 0 });
  const extra = more.list === list ? more.extra : 0;
  const shown = matches.slice(0, FIRST_SHOWN + extra);
  const left = matches.length - shown.length;

  // Whatever is not on our list is one Amazon search away
  const amazonQuery = /marvel/i.test(query) ? query : `Marvel ${query}`;

  return (
    <section id="shop" aria-labelledby="shop-title" className="mt-10 scroll-mt-24 sm:mt-14">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div>
          <h2
            id="shop-title"
            className="font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
          >
            Shop Marvel
          </h2>
          <p className="mt-1 max-w-xl text-[12px] leading-relaxed text-[var(--pt-muted)] sm:text-[13px]">
            Our picks for readers, builders and collectors. Each one opens on Amazon, where you can
            see the price and what is in stock.
          </p>
        </div>

        <div role="group" aria-label="Amazon store" className="flex items-center">
          <span className="mr-2 text-[11px] text-[var(--pt-muted)]">Amazon store</span>
          {AMAZON_STORE_IDS.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={store === id}
              onClick={() => setAmazonStore(id)}
              className={cn(CHIP, "-ml-0.5", chipColor(store === id))}
            >
              {AMAZON_STORES[id].label}
            </button>
          ))}
        </div>
      </div>

      {isAffiliate(store) && (
        <p className="mt-2 text-[12px] font-semibold text-[var(--pt-ink)]">{AMAZON_DISCLOSURE}</p>
      )}

      {(!searching || foundHero) && <ShopByHero found={foundHero} />}

      {!searching && (
        <div
          role="group"
          aria-label="Product categories"
          className="mt-4 flex gap-2 overflow-x-auto pb-2 md:flex-wrap md:overflow-visible"
        >
          <button
            type="button"
            aria-pressed={category === "all"}
            onClick={() => setCategory("all")}
            className={cn(CHIP, chipColor(category === "all"))}
          >
            All {SHOP_PRODUCT_COUNT}
          </button>
          {SHOP_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={category === c.id}
              onClick={() => setCategory(c.id)}
              className={cn(CHIP, chipColor(category === c.id))}
            >
              {c.name}
            </button>
          ))}
        </div>
      )}

      <ul className="mt-3 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-3">
        {shown.map(({ product, category: c }) => {
          const Icon = CATEGORY_ICON[c.id];
          return (
            <li key={product.query}>
              <a
                href={amazonSearchUrl(store, product.query)}
                target="_blank"
                rel={amazonRel(store)}
                className="group flex h-full items-start gap-3 border-2 border-[var(--pt-ink)] bg-white p-3 shadow-[3px_3px_0_var(--pt-ink)] transition-[transform,box-shadow] duration-150 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_var(--pt-ink)] sm:p-4"
              >
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-[var(--pt-ink)]"
                  style={{ background: `color-mix(in srgb, ${c.accent} 35%, white)` }}
                  aria-hidden
                >
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col self-stretch">
                  <span className="font-display text-[15px] font-bold leading-tight sm:text-base">
                    {product.title}
                  </span>
                  <span className="mt-1 text-[12px] leading-snug text-[var(--pt-muted)]">
                    {product.note}
                  </span>
                  <span className="mt-auto pt-2 text-[11px] font-bold group-hover:underline">
                    See on Amazon <span aria-hidden>↗</span>
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {left > 0 && (
          <button
            type="button"
            onClick={() => setMore({ list, extra: extra + SHOW_MORE })}
            className="pt-watch-primary cursor-pointer"
          >
            Show {Math.min(left, SHOW_MORE)} more of {matches.length}
          </button>
        )}
        {searching && (
          <a
            href={amazonSearchUrl(store, amazonQuery)}
            target="_blank"
            rel={amazonRel(store)}
            className="pt-watch-secondary max-w-full"
          >
            <span className="truncate">Search Amazon for “{amazonQuery}”</span>
            <span className="ml-1.5" aria-hidden>
              ↗
            </span>
          </a>
        )}
      </div>
    </section>
  );
}
