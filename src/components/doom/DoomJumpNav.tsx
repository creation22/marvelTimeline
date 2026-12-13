const LINKS = [
  ["who", "Who he is"],
  ["powers", "Powers"],
  ["origin", "Backstory"],
  ["theories", "Theories"],
  ["trailers", "Trailers"],
  ["rivals", "Rivals"],
  ["legacy", "Comics"],
  ["next", "What to watch"],
];

/** Plain links to the sections further down the page. */
export function DoomJumpNav() {
  return (
    <nav aria-label="On this page" className="relative bg-[var(--doom-bg)]">
      <ul className="mx-auto grid max-w-[96rem] grid-cols-2 px-3 py-3 sm:grid-cols-4 sm:px-6 lg:flex lg:gap-x-5 xl:gap-x-7">
        {LINKS.map(([id, label]) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="flex min-h-11 items-center text-sm font-semibold underline decoration-[var(--doom-line)] decoration-2 underline-offset-4 hover:text-[var(--doom-green)] hover:decoration-[var(--doom-green)]"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
