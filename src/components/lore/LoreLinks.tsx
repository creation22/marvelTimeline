import Link from "next/link";
import { getCatalogItem, getCharacter } from "@/lib/data";

export const LINK =
  "inline-flex min-h-9 items-center font-semibold underline decoration-2 underline-offset-4 decoration-[var(--pt-ink)]/25 hover:decoration-[var(--pt-red)]";

/** Title name for display. */
export function titleName(slug: string): string {
  const item = getCatalogItem(slug);
  // Fail the static build rather than ship a dead link.
  if (!item) throw new Error(`Unknown title slug: ${slug}`);
  return item.title;
}

export function TitleLink({ slug }: { slug: string }) {
  return (
    <Link href={`/movies/${slug}`} className={LINK}>
      {titleName(slug)}
    </Link>
  );
}

export function CharacterLink({ slug, label }: { slug: string; label?: string }) {
  const character = getCharacter(slug);
  if (!character) throw new Error(`Unknown character slug: ${slug}`);
  // Two heroes are called Captain America, so add the real name unless it repeats the hero name.
  const realName = "realName" in character ? character.realName : undefined;
  const fullName = realName && !realName.startsWith(character.name) ? `${character.name} (${realName})` : character.name;
  return (
    <Link href={`/characters/${slug}`} className={LINK}>
      {label ?? fullName}
    </Link>
  );
}
