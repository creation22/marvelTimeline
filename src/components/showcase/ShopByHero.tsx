"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { heroSearches, SHOP_HEROES } from "@/data/shop-heroes";
import { amazonRel, amazonSearchUrl, useAmazonStore } from "@/lib/amazon";

/** Pick a hero, get every kind of product with them on it */
export function ShopByHero({ found }: { found?: string }) {
  const store = useAmazonStore();
  const selectId = useId();
  const [picked, setPicked] = useState(SHOP_HEROES[0].name);

  // A hero named in the page's search box wins over the last pick
  const name = found ?? picked;
  const hero = SHOP_HEROES.find((h) => h.name === name) ?? SHOP_HEROES[0];

  return (
    <div className="mt-5 border-2 border-[var(--pt-ink)] bg-white p-4 shadow-[3px_3px_0_var(--pt-ink)] sm:p-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {found ? (
          <h3 className="font-display text-lg font-bold leading-tight sm:text-xl">
            Everything {hero.name}
          </h3>
        ) : (
          <>
            <h3 className="font-display text-lg font-bold leading-tight sm:text-xl">
              <label htmlFor={selectId}>Shop by hero</label>
            </h3>
            <span className="relative min-w-0">
              <select
                id={selectId}
                value={picked}
                onChange={(e) => setPicked(e.target.value)}
                className="min-h-11 max-w-full cursor-pointer appearance-none border-2 border-[var(--pt-ink)] bg-[var(--pt-lime)] py-1.5 pl-3 pr-9 text-base font-bold"
              >
                {SHOP_HEROES.map((h) => (
                  <option key={h.name}>{h.name}</option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2"
                strokeWidth={2.5}
                aria-hidden
              />
            </span>
          </>
        )}
      </div>

      <ul className="mt-3 flex flex-wrap gap-2">
        {heroSearches(hero).map(({ label, query }) => (
          <li key={label}>
            <a
              href={amazonSearchUrl(store, query)}
              target="_blank"
              rel={amazonRel(store)}
              aria-label={`${hero.name} ${label} on Amazon`}
              className="flex min-h-10 items-center border-2 border-[var(--pt-ink)] px-3 text-[12px] font-bold transition-colors hover:bg-[var(--pt-lime)]"
            >
              {label} <span className="ml-1.5" aria-hidden>↗</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
