"use client";

import { useCallback, useEffect, useRef } from "react";
import type { CardResult } from "./QuizCard";
import { TRAIT_LOOKS } from "./traits";

/** JPEG is for files. The clipboard only takes PNG. */
export type PictureType = "image/jpeg" | "image/png";
export type GetPicture = (type: PictureType) => Promise<Blob>;

/** Long enough that typing a name does not redraw the card at every letter */
const TYPING_PAUSE = 400;

/**
 * The finished card as a picture, made in the browser so the name on it never leaves the device.
 * It is drawn ahead of time because browsers only allow sharing and copying just after a click.
 * Render `icons` somewhere on the page: the picture is drawn with them.
 */
export function useCardPicture(result: CardResult, owner: string, ahead: PictureType) {
  const iconsRef = useRef<HTMLSpanElement>(null);
  const made = useRef(new Map<string, Promise<Blob>>());

  const getPicture: GetPicture = useCallback(
    (type) => {
      const key = `${type} ${result.character.slug} ${owner}`;
      const known = made.current.get(key);
      if (known) return known;
      const picture = import("./card-image").then(({ drawCardImage }) =>
        drawCardImage(result, owner, [...iconsRef.current!.querySelectorAll("svg")], type)
      );
      // Only the last picture of each type is worth keeping
      for (const old of made.current.keys()) if (old.startsWith(type)) made.current.delete(old);
      made.current.set(key, picture);
      // A failed picture is tried again on the next click
      picture.catch(() => made.current.delete(key));
      return picture;
    },
    [result, owner]
  );

  useEffect(() => {
    const timer = setTimeout(() => getPicture(ahead).catch(() => undefined), TYPING_PAUSE);
    return () => clearTimeout(timer);
  }, [getPicture, ahead]);

  const icons = (
    <span ref={iconsRef} hidden>
      {result.levels.slice(0, 4).map(({ trait }) => {
        const { Icon } = TRAIT_LOOKS[trait];
        return <Icon key={trait} strokeWidth={2.5} />;
      })}
    </span>
  );

  return { getPicture, icons };
}
