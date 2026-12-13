import Link from "next/link";

/** Text-only card: guide name, one line of facts, optional description. */
export function GuideLink({ href, name, meta, text }: { href: string; name: string; meta?: string; text?: string }) {
  return (
    <Link href={href} className="pt-hard group flex h-full flex-col p-3 sm:p-4">
      <h3 className="font-display text-base font-bold leading-snug group-hover:underline sm:text-lg">{name}</h3>
      {meta && <p className="mt-1 text-[12px] font-semibold">{meta}</p>}
      {text && <p className="mt-2 text-[13px] leading-relaxed text-[var(--pt-muted)]">{text}</p>}
    </Link>
  );
}
