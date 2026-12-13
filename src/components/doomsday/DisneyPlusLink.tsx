import { getPrimaryWatchLink } from "@/lib/watch";

export function DisneyPlusLink({ title }: { title: string }) {
  const link = getPrimaryWatchLink(title);
  if (!link) return null;
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Find ${title} on Disney+ (opens in a new tab)`}
      className="inline-flex min-h-9 items-center border-2 border-[var(--pt-ink)] bg-white px-3 text-[12px] font-bold hover:bg-[var(--pt-amber)]"
    >
      Find on Disney+
    </a>
  );
}
