import Link from "next/link";

const TEASER =
  "group flex min-h-16 flex-col justify-center border-2 border-[var(--pt-ink)] px-3 py-2.5 shadow-[3px_3px_0_var(--pt-ink)] transition-[transform,box-shadow] hover:translate-x-px hover:translate-y-px hover:shadow-[2px_2px_0_var(--pt-ink)]";

/** Two small links under the character quiz card at the top of the home page */
export function HomeTeasers() {
  return (
    <div className="mt-3 grid grid-cols-2 gap-3">
      <Link href="/trivia" className={`${TEASER} bg-[var(--pt-lime)]`}>
        <span className="font-display text-[15px] font-bold leading-tight">Marvel exam</span>
        <span className="mt-0.5 text-[11px] font-semibold leading-snug">10 deep questions. Can you pass?</span>
      </Link>
      <Link href="/fan-theories/send" className={`${TEASER} bg-[var(--pt-amber)]`}>
        <span className="font-display text-[15px] font-bold leading-tight">Got a theory?</span>
        <span className="mt-0.5 text-[11px] font-semibold leading-snug">Send it. The best go on the site.</span>
      </Link>
    </div>
  );
}
