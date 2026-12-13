"use client";

import { useState } from "react";
import {
  Blocks,
  BookOpen,
  Clapperboard,
  Gamepad2,
  Lamp,
  Library,
  Shield,
  Shirt,
  Skull,
  Star,
  type LucideIcon,
} from "lucide-react";
import { SHOP_CATEGORIES, SHOP_PRODUCT_COUNT, type ShopCategoryId } from "@/data/shop-products";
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

/** Our own icons: Amazon's photos may only be shown through its API */
const CATEGORY_ICON: Record<ShopCategoryId, LucideIcon> = {
  doomsday: Skull,
  "graphic-novels": BookOpen,
  omnibus: Library,
  lego: Blocks,
  figures: Shield,
  movies: Clapperboard,
  games: Gamepad2,
  books: Star,
  clothing: Shirt,
  home: Lamp,
};

const ALL_PRODUCTS = SHOP_CATEGORIES.flatMap((c) =>
  c.products.map((product) => ({ product, category: c }))
);

/** "All" starts with this many, so the section doesn't bury the footer */
const FIRST_SHOWN = 12;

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
  const [showAll, setShowAll] = useState(false);

  // The page's search box covers the whole shop, whichever category is open
  const searching = query.length > 0;
  const matches = ALL_PRODUCTS.filter(({ product, category: c }) =>
    searching
      ? `${product.title} ${product.note} ${product.query} ${c.name}`.toLowerCase().includes(query)
      : category === "all" || c.id === category
  );
  const collapsed = !searching && category === "all" && !showAll;
  const shown = collapsed ? matches.slice(0, FIRST_SHOWN) : matches;

  if (searching && matches.length === 0) return null;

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
            <li key={`${c.id}-${product.title}`}>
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

      {collapsed && matches.length > FIRST_SHOWN && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="pt-watch-primary mt-5 cursor-pointer"
        >
          Show all {matches.length} products
        </button>
      )}
    </section>
  );
}
