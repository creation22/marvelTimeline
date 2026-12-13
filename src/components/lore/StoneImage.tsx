import Image from "next/image";

/** Photo of the stone. Decorative: always shown next to its name. */
export function StoneImage({ slug, className }: { slug: string; className: string }) {
  return (
    <Image src={`/images/lore/${slug}.webp`} alt="" width={240} height={320} sizes="96px" className={`${className} shrink-0`} />
  );
}
