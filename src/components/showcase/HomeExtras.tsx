import Link from "next/link";
import { TheorySubmitForm } from "@/components/theories/TheorySubmitForm";
import type { CatalogItem } from "@/data/catalog";
import { SUBMIT_URL } from "@/lib/theory-form";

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
      <a href="#send-theory" className={`${TEASER} bg-[var(--pt-amber)]`}>
        <span className="font-display text-[15px] font-bold leading-tight">Got a theory?</span>
        <span className="mt-0.5 text-[11px] font-semibold leading-snug">Send it. The best go on the site.</span>
      </a>
    </div>
  );
}

/** The fan theory form at the end of the timeline, the same one as on /fan-theories */
export function HomeTheorySection({ items }: { items: CatalogItem[] }) {
  const titles = items.map(({ slug, title }) => ({ slug, title })).sort((a, b) => a.title.localeCompare(b.title));
  return (
    <section
      id="send-theory"
      aria-labelledby="send-theory-title"
      className="mt-12 scroll-mt-24 border-2 border-[var(--pt-ink)] bg-[var(--pt-ink)] p-5 text-white shadow-[4px_4px_0_var(--pt-red)] sm:p-7"
    >
      <h2 id="send-theory-title" className="font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
        Got a Marvel theory?
      </h2>
      <p className="mt-2 max-w-xl text-[13px] leading-relaxed sm:text-sm">
        Tell us what you think is going on and why. We read every one and put the best on{" "}
        <Link href="/fan-theories" className="font-bold text-[var(--pt-lime)] underline underline-offset-4">
          the fan theories page
        </Link>
        , with the name you choose.
      </p>
      <div className="max-w-3xl">
        <TheorySubmitForm titles={titles} fallback={SUBMIT_URL} />
      </div>
    </section>
  );
}
