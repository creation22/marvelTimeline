import type { ShopProduct } from "@/data/shop-products";
import { productLook } from "@/lib/shop-art";
import { EMBLEMS } from "./shop-art/emblems";
import { objectArt } from "./shop-art/objects";

/**
 * Our own drawing of a product. Amazon's photos may only be shown through its
 * API, and brand logos are not ours to use.
 */
export function ProductArt({ product, className }: { product: ShopProduct; className?: string }) {
  const { object, emblem, a, b, e, solo, variant } = productLook(product);
  const { draw, at, on, top } = objectArt(object);

  // `on` says the emblem sits on something other than the main colour
  const color = on ? (solo ?? a) : (e ?? b);
  const behind = on === "b" ? b : on === "tile" || on === undefined ? (on ? "#fff" : a) : on;

  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      stroke="#1a1a1a"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden
    >
      {draw(a, b, variant)}
      {at && (
        <g transform={`translate(${at[0]} ${at[1]}) scale(${at[2]})`} stroke="none">
          {EMBLEMS[emblem](color, behind)}
        </g>
      )}
      {top?.(a, b)}
    </svg>
  );
}
