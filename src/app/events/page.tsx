import Link from "next/link";
import { EventSection } from "@/components/lore/EventSection";
import { textOn } from "@/components/lore/lore-colors";
import { LINK } from "@/components/lore/LoreLinks";
import { JsonLd } from "@/components/site/JsonLd";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { EVENT_CHAPTERS, MCU_EVENTS } from "@/data/mcu-events";
import { moviePoster } from "@/lib/images";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Major MCU Events in Order",
  description:
    "The biggest events in the MCU in story order, from Captain America in the ice to the Snap, the Blip and Doctor Doom. What happened, when, and what to watch.",
  path: "/events",
  image: moviePoster("avengers-endgame"),
});

const chapters = EVENT_CHAPTERS.map((c) => ({
  ...c,
  events: c.events.map((slug) => {
    const event = MCU_EVENTS.find((e) => e.slug === slug);
    if (!event) throw new Error(`Unknown event slug: ${slug}`);
    return event;
  }),
}));
if (chapters.flatMap((c) => c.events).some((e, i) => e !== MCU_EVENTS[i])) {
  throw new Error("EVENT_CHAPTERS must list every event once, in story order");
}

export default function EventsPage() {
  return (
    <PageShell>
      <JsonLd data={breadcrumbs({ name: "Major events", path: "/events" })} />
      <PageIntro title="Major MCU events in order">
        <p>
          {MCU_EVENTS.length} events that shape the story, in the order they happen. Years are story time, not release
          dates.
        </p>
        <p className="mt-2 font-semibold text-[var(--pt-ink)]">
          Spoilers: this page gives away endings and credit scenes, up to VisionQuest and the 2026 cut of Avengers:
          Endgame.
        </p>
      </PageIntro>

      <nav aria-label="Jump to an event" className="mb-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {chapters.map((c) => (
          <div
            key={c.title}
            className="border-2 border-[var(--pt-ink)] p-3 shadow-[3px_3px_0_var(--pt-ink)]"
            style={{ background: c.color, color: textOn(c.color) }}
          >
            <p className="font-display text-[17px] font-bold leading-tight">{c.title}</p>
            <ul className="mt-1.5">
              {c.events.map((e) => (
                <li key={e.slug}>
                  <a href={`#${e.slug}`} className="flex min-h-9 items-center text-[13px] font-semibold hover:underline">
                    {e.short}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="space-y-14">
        {chapters.map((c) => (
          <section key={c.title} aria-label={c.title}>
            <h2 className="mb-4 font-display text-3xl font-bold tracking-tight sm:mb-5 sm:text-5xl">
              <span
                className="box-decoration-clone px-2"
                style={{ background: c.color, color: textOn(c.color) }}
              >
                {c.title}
              </span>
            </h2>
            <div className="space-y-6 sm:space-y-8">
              {c.events.map((e) => (
                <EventSection key={e.slug} event={e} color={c.color} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="mt-10 max-w-2xl text-[13px] leading-relaxed sm:text-sm">
        <h2 className="font-display text-xl font-bold">How the dates work</h2>
        <p className="mt-2">
          Dates follow what the films and shows say, and Marvel&apos;s official timeline book where they are silent.
          Marvel has changed a few of them over the years, so some guides differ by a year or two.
        </p>
        <p className="mt-2">
          Next: see{" "}
          <Link href="/infinity-stones" className={LINK}>
            who held each Infinity Stone
          </Link>{" "}
          or{" "}
          <Link href="/doctor-doom#next" className={LINK}>
            what to watch before Avengers: Doomsday
          </Link>
          .
        </p>
      </section>
    </PageShell>
  );
}
