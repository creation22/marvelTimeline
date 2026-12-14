import Link from "next/link";
import { textOn } from "@/components/lore/lore-colors";
import { LINK } from "@/components/lore/LoreLinks";
import { JsonLd } from "@/components/site/JsonLd";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { KnownTheoryCard, ReaderTheoryCard } from "@/components/theories/TheoryCard";
import { KNOWN_THEORIES, READER_THEORIES, SUBMIT_BY_FORM, SUBMIT_URL } from "@/data/fan-theories";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Marvel Fan Theories",
  description:
    "Marvel fan theories to read: what may happen in Avengers: Doomsday, which ones came true, and which ones Marvel ruled out. Send in your own.",
  path: "/fan-theories",
});

/** An odd last card takes the full row instead of leaving a hole. */
const GRID = "grid gap-5 md:grid-cols-2 md:gap-6 md:[&>:last-child:nth-child(odd)]:col-span-2";

export default function FanTheoriesPage() {
  return (
    <PageShell>
      <JsonLd data={breadcrumbs({ name: "Fan theories", path: "/fan-theories" })} />
      <PageIntro title="Marvel fan theories">
        <p>
          What fans think will happen in Avengers: Doomsday, the mysteries that are still open, and which theories turned
          out to be right.
        </p>
        <p className="mt-2 font-semibold text-[var(--pt-ink)]">
          Spoilers: this page gives away films and shows up to The Fantastic Four: First Steps, and the Doomsday trailers.
          Theories about anything newer stay closed until you open them.
        </p>
      </PageIntro>

      <nav aria-label="On this page" className="mb-6">
        <ul className="flex flex-wrap gap-2 sm:gap-3">
          {KNOWN_THEORIES.map(({ id, title, color }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="inline-flex min-h-11 items-center border-2 border-[var(--pt-ink)] px-3 text-[13px] font-bold hover:underline sm:text-sm"
                style={{ background: color, color: textOn(color) }}
              >
                {title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section
        id="submit"
        aria-labelledby="submit-title"
        className="mb-12 scroll-mt-28 border-2 border-[var(--pt-ink)] bg-[var(--pt-ink)] p-5 text-white sm:mb-14 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-7"
      >
        <div className="max-w-xl">
          <h2 id="submit-title" className="font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
            Got a theory?
          </h2>
          <p className="mt-2 text-[13px] leading-relaxed sm:text-sm">
            Tell us what you think is going on and why. We read them ourselves and add the ones we like to this page, with
            the name you choose.
          </p>
        </div>
        <a
          href={SUBMIT_URL}
          {...(SUBMIT_BY_FORM && { target: "_blank", rel: "noopener noreferrer" })}
          className="mt-5 inline-flex min-h-12 shrink-0 items-center border-2 border-[var(--pt-lime)] bg-[var(--pt-lime)] px-5 py-3 font-display text-base font-bold text-[var(--pt-ink)] hover:bg-white sm:mt-0"
        >
          Send your theory
          {SUBMIT_BY_FORM && <span className="sr-only"> (opens a Google Form in a new tab)</span>}
        </a>
      </section>

      <div className="space-y-12 sm:space-y-14">
        <section aria-labelledby="from-readers">
          <h2 id="from-readers" className="mb-4 font-display text-3xl font-bold tracking-tight sm:mb-5 sm:text-5xl">
            From readers
          </h2>
          {READER_THEORIES.length > 0 ? (
            <div className={GRID}>
              {READER_THEORIES.map((theory) => (
                <ReaderTheoryCard key={theory.slug} theory={theory} />
              ))}
            </div>
          ) : (
            <p className="border-2 border-dashed border-[var(--pt-ink)] p-5 text-[13px] leading-relaxed sm:text-sm">
              Nothing here yet. Yours could be the first.
            </p>
          )}
        </section>

        {KNOWN_THEORIES.map((group) => (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-24">
            <h2
              id={`${group.id}-title`}
              className="mb-4 font-display text-3xl font-bold tracking-tight sm:mb-5 sm:text-5xl"
            >
              <span className="box-decoration-clone px-2" style={{ background: group.color, color: textOn(group.color) }}>
                {group.title}
              </span>
            </h2>
            <div className={GRID}>
              {group.theories.map((theory) => (
                <KnownTheoryCard key={theory.slug} theory={theory} group={group} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-12 text-[13px] leading-relaxed sm:text-sm">
        Want more? See{" "}
        <Link href="/doctor-doom#theories" className={LINK}>
          the theories about Doctor Doom
        </Link>
        .
      </p>
    </PageShell>
  );
}
