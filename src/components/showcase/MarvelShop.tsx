"use client";

import { Suspense, useId, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Archive,
  Backpack,
  Bike,
  Blocks,
  BookOpen,
  Bug,
  ChevronDown,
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
import { heroSearches, SHOP_HEROES, type ShopHero } from "@/data/shop-heroes";
import { SHOP_CATEGORIES, type ShopCategoryId } from "@/data/shop-products";
import {
  AMAZON_BUDGETS,
  AMAZON_DISCLOSURE,
  AMAZON_ORDERS,
  AMAZON_STORE_IDS,
  AMAZON_STORES,
  amazonRel,
  amazonSearchUrl,
  isAffiliate,
  setAmazonStore,
  useAmazonStore,
} from "@/lib/amazon";
import {
  findHero,
  findItems,
  groupOf,
  heroId,
  heroInSearch,
  inType,
  SHOP_GROUPS,
  SHOP_SORTS,
  simplify,
  sortItems,
} from "@/lib/shop";
import { cn } from "@/lib/utils";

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

const FIRST_SHOWN = 24;
const SHOW_MORE = 48;

const CHIP =
  "shrink-0 cursor-pointer whitespace-nowrap border-2 border-[var(--pt-ink)] px-3 py-2 text-[12px] font-bold transition-colors";
const chipColor = (on: boolean) =>
  on ? "bg-[var(--pt-ink)] text-white" : "bg-white text-[var(--pt-ink)] hover:bg-[var(--pt-lime)]";
const CHIP_ROW = "flex gap-2 overflow-x-auto pb-1.5 md:flex-wrap md:overflow-visible md:pb-0";
const CHIP_COUNT = "font-normal opacity-75";

/** Which Amazon the links go to, and the sentence Amazon requires beside them */
export function ShopStoreSwitch() {
  const store = useAmazonStore();
  return (
    <div>
      <div role="group" aria-label="Amazon store" className="flex items-center">
        <span className="mr-2 text-[12px] text-[var(--pt-muted)]">Amazon store</span>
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
      {isAffiliate(store) && (
        <p className="mt-2 text-[12px] font-semibold text-[var(--pt-ink)]">{AMAZON_DISCLOSURE}</p>
      )}
    </div>
  );
}

interface Option {
  /** Empty for the default choice */
  id: string;
  label: string;
}

function Picker({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Option[];
}) {
  const id = useId();
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1 block truncate text-[12px] font-bold">
        {label}
      </label>
      <span className="relative block">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "h-11 w-full cursor-pointer appearance-none truncate border-2 border-[var(--pt-ink)] pl-3 pr-8 text-[13px] font-semibold",
            // Lime marks a choice that is not the default
            value ? "bg-[var(--pt-lime)]" : "bg-white"
          )}
        >
          {options.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2"
          strokeWidth={2.5}
          aria-hidden
        />
      </span>
    </div>
  );
}

const HERO_OPTIONS: Option[] = [
  { id: "", label: "All heroes" },
  ...SHOP_HEROES.map((h) => ({ id: heroId(h), label: h.name })).sort((a, b) =>
    a.label.localeCompare(b.label, "en")
  ),
];

/** The choices live in the address, so a filtered shop can be shared and linked to */
function setParam(key: string, value: string) {
  const params = new URLSearchParams(window.location.search);
  if (value) params.set(key, value);
  else params.delete(key);
  const query = params.toString();
  window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
}

function HeroLinks({ hero, href }: { hero: ShopHero; href: (query: string) => string }) {
  const store = useAmazonStore();
  return (
    <section
      aria-label={`${hero.name} on Amazon`}
      className="mt-4 border-2 border-[var(--pt-ink)] bg-white p-3 sm:p-4"
    >
      <h2 className="font-display text-base font-bold leading-tight sm:text-lg">
        Everything {hero.name} on Amazon
      </h2>
      <ul className="mt-2.5 flex flex-wrap gap-2">
        {heroSearches(hero).map(({ label, query }) => (
          <li key={label}>
            <a
              href={href(query)}
              target="_blank"
              rel={amazonRel(store)}
              className="flex min-h-9 items-center border-2 border-[var(--pt-ink)] px-2.5 text-[12px] font-bold transition-colors hover:bg-[var(--pt-lime)]"
            >
              {label}
              <span className="ml-1.5" aria-hidden>
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ShopBrowser({ search }: { search: string }) {
  const store = useAmazonStore();
  const params = new URLSearchParams(search);
  const [text, setText] = useState(params.get("q") ?? "");

  // Anything unknown in the address counts as "not picked"
  const group = groupOf(params.get("type"));
  const type = group ? params.get("type") : null;
  const hero = findHero(params.get("hero"));
  const sort = SHOP_SORTS.find((s) => s.id === params.get("sort"))?.id ?? "";
  const budget = AMAZON_BUDGETS[store].find((b) => b.id === params.get("budget"));
  const order = AMAZON_ORDERS.find((o) => o.id === params.get("order"))?.id ?? "";

  const words = simplify(text).split(" ").filter(Boolean);
  const found = findItems(words, hero);
  const items = sortItems(
    found.filter((item) => inType(item, type)),
    sort
  );
  const count = (t: string) => found.filter((item) => inType(item, t)).length;

  // "Show more" belongs to one list: changing a filter starts short again
  const list = [words.join(" "), type, hero?.name, sort].join("|");
  const [more, setMore] = useState({ list, extra: 0 });
  const extra = more.list === list ? more.extra : 0;
  const shown = items.slice(0, FIRST_SHOWN + extra);
  const left = items.length - shown.length;

  const href = (query: string) => amazonSearchUrl(store, query, { budget, order });
  const linkedHero = hero ?? heroInSearch(words);

  // Whatever is not on our list is one Amazon search away
  const typed = text.trim();
  const amazonQuery = /marvel/i.test(typed) ? typed : `Marvel ${typed}`;
  const changed = !!(typed || type || hero || sort || budget || order);

  return (
    <div className="mt-5">
      <input
        type="search"
        aria-label="Search the shop"
        placeholder="Search comics, LEGO, figures..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="h-12 w-full border-2 border-[var(--pt-ink)] bg-white px-3.5 text-base shadow-[3px_3px_0_var(--pt-ink)] placeholder:text-[var(--pt-muted)] focus:shadow-[4px_4px_0_var(--pt-lime)] focus:outline-none sm:px-4"
      />

      <div className="mt-4 grid grid-cols-2 gap-x-2.5 gap-y-3 sm:gap-x-3 lg:grid-cols-4">
        <Picker
          label="Hero"
          value={hero ? heroId(hero) : ""}
          onChange={(v) => setParam("hero", v)}
          options={HERO_OPTIONS}
        />
        <Picker
          label="Price on Amazon"
          value={budget?.id ?? ""}
          onChange={(v) => setParam("budget", v)}
          options={[{ id: "", label: "Any price" }, ...AMAZON_BUDGETS[store]]}
        />
        <Picker
          label="Sort this page"
          value={sort}
          onChange={(v) => setParam("sort", v)}
          options={[{ id: "", label: "Our mix" }, ...SHOP_SORTS]}
        />
        <Picker
          label="Sort on Amazon"
          value={order}
          onChange={(v) => setParam("order", v)}
          options={[{ id: "", label: "Best match" }, ...AMAZON_ORDERS]}
        />
      </div>

      <div role="group" aria-label="Product types" className={cn(CHIP_ROW, "mt-4")}>
        <button
          type="button"
          aria-pressed={!type}
          onClick={() => setParam("type", "")}
          className={cn(CHIP, chipColor(!type))}
        >
          All <span className={CHIP_COUNT}>{found.length}</span>
        </button>
        {SHOP_GROUPS.map((g) => (
          <button
            key={g.id}
            type="button"
            aria-pressed={group === g}
            onClick={() => setParam("type", g.id)}
            className={cn(CHIP, chipColor(group === g))}
          >
            {g.name} <span className={CHIP_COUNT}>{count(g.id)}</span>
          </button>
        ))}
      </div>

      {group && group.categories.length > 1 && (
        <div role="group" aria-label={`Kinds of ${group.name}`} className={cn(CHIP_ROW, "mt-2")}>
          {SHOP_CATEGORIES.filter((c) => group.categories.includes(c.id)).map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={type === c.id}
              // Pressing the open one again goes back to the whole group
              onClick={() => setParam("type", type === c.id ? group.id : c.id)}
              className={cn(
                CHIP,
                "py-1.5 hover:bg-[var(--pt-lime)]",
                type === c.id ? "bg-[var(--pt-lime)]" : "border-dashed bg-white"
              )}
            >
              {c.name} <span className={CHIP_COUNT}>{count(c.id)}</span>
            </button>
          ))}
        </div>
      )}

      {linkedHero && <HeroLinks hero={linkedHero} href={href} />}

      <div className="mt-4 flex min-h-8 flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[12px]">
        <p>
          <span aria-live="polite">
            <strong>{items.length}</strong> {items.length === 1 ? "product" : "products"}
          </span>
          {(budget || order) && (
            <span className="text-[var(--pt-muted)]">
              . Amazon applies your price and sorting when you open one.
            </span>
          )}
        </p>
        {changed && (
          <button
            type="button"
            onClick={() => {
              setText("");
              window.history.replaceState(null, "", window.location.pathname);
            }}
            className="cursor-pointer py-1 font-bold underline underline-offset-2 hover:text-[var(--pt-red)]"
          >
            Clear filters
          </button>
        )}
      </div>

      <ul className="mt-2 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-3">
        {shown.map(({ product, category }) => {
          const Icon = CATEGORY_ICON[category.id];
          return (
            <li key={product.query}>
              <a
                href={href(product.query)}
                target="_blank"
                rel={amazonRel(store)}
                className="group flex h-full items-start gap-3 border-2 border-[var(--pt-ink)] bg-white p-3 shadow-[3px_3px_0_var(--pt-ink)] transition-[transform,box-shadow] duration-150 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_var(--pt-ink)] sm:p-4"
              >
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-[var(--pt-ink)]"
                  style={{ background: `color-mix(in srgb, ${category.accent} 35%, white)` }}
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
                  <span className="mt-auto pt-2 text-[12px] font-bold group-hover:underline">
                    See on Amazon <span aria-hidden>↗</span>
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>

      {items.length === 0 && (
        <p className="border-2 border-dashed border-[var(--pt-ink)] p-5 text-center text-sm">
          Nothing on our list matches all of that. Try clearing a filter.
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {left > 0 && (
          <button
            type="button"
            onClick={() => setMore({ list, extra: extra + SHOW_MORE })}
            className="pt-watch-primary cursor-pointer"
          >
            Show {Math.min(left, SHOW_MORE)} more
          </button>
        )}
        {typed && (
          <a
            href={href(amazonQuery)}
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
    </div>
  );
}

function ShopFromAddress() {
  const params = useSearchParams();
  // Only a link from another page sets `q`, and it replaces what was typed here
  return <ShopBrowser key={params.get("q") ?? ""} search={params.toString()} />;
}

/**
 * Marvel products on Amazon, with search, filters and sorting. Products live in
 * src/data/shop-products.ts, heroes in src/data/shop-heroes.ts, and the
 * Associates tags in src/lib/amazon.ts.
 */
export function MarvelShop() {
  return (
    // The address is unknown while prerendering, so the HTML holds the unfiltered shop
    <Suspense fallback={<ShopBrowser search="" />}>
      <ShopFromAddress />
    </Suspense>
  );
}
