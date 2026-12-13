import type { Metadata } from "next";
import Link from "next/link";
import { DisneyCollection } from "@/components/doomsday/DisneyCollection";
import { ShortList } from "@/components/doomsday/ShortList";
import { WatchedCount } from "@/components/doomsday/WatchedCount";
import { DoomsdayCountdown } from "@/components/site/DoomsdayCountdown";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import {
  DISNEY_COLLECTION,
  DISNEY_COLLECTION_URL,
  RELEASE_DATES,
  RUSSO_INTERVIEW_URL,
  SHORT_LIST,
} from "@/data/doomsday";
import { moviePoster } from "@/lib/images";
import { jsonLd, pageMetadata } from "@/lib/seo";
import { getTitleDetails } from "@/lib/title-details";

export const metadata: Metadata = pageMetadata({
  title: "What to Watch Before Avengers: Doomsday",
  description:
    "Short on time? Watch Avengers: Endgame and Loki. See the short list, the full Disney+ countdown list in order, and release dates.",
  path: "/doomsday",
  image: moviePoster("avengers-doomsday"),
});

/** Rounded hours for some titles, or null until every one of them has a checked runtime. */
function hours(slugs: string[]): number | null {
  let total = 0;
  for (const slug of slugs) {
    const minutes = getTitleDetails(slug)?.runtimeMinutes;
    if (!minutes) return null;
    total += minutes;
  }
  return Math.round(total / 60);
}

function shortListTime(): string {
  const start = "Endgame: Encore takes about 3 hours.";
  const withLoki = hours(["avengers-endgame", "loki-s1", "loki-s2"]);
  const all = hours(SHORT_LIST.flatMap((item) => item.entries.map((entry) => entry.slug)));
  if (!withLoki || !all) return `${start} Loki is 12 episodes over two seasons, so keep the rest of a weekend for it.`;
  return `${start} With both seasons of Loki it is about ${withLoki} hours. All four picks take about ${all} hours.`;
}

const FAQ: { q: string; a: string }[] = [
  {
    q: "When does Avengers: Doomsday come out?",
    a: `It opens on ${RELEASE_DATES.map((r) => `${r.date} in ${r.places}`).join("; ")}. For other countries, check your local cinema.`,
  },
  {
    q: "Do I need to watch every Marvel film first?",
    a: "No. Disney+ says you can jump in without having seen any earlier Marvel film or show. If you want some background, co-director Joe Russo named two titles: Endgame and Loki.",
  },
  { q: "How long does the short list take?", a: shortListTime() },
  {
    q: "Should I watch Infinity War before Endgame?",
    a: "Yes, if you have never seen it. Endgame picks up the story straight after Avengers: Infinity War. Add about two and a half hours.",
  },
  {
    q: "How long is Avengers: Doomsday?",
    a: "2 hours and 31 minutes, according to the British film board (BBFC).",
  },
  {
    q: "Does Avengers: Doomsday have a credit scene?",
    a: "Yes, so stay in your seat. Directors Joe and Anthony Russo told the cinema chain Cineworld to stay until the end of the credits. We do not say what happens.",
  },
];

const faqSchema = {
  "@type": "FAQPage",
  mainEntity: FAQ.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const trackedSlugs = DISNEY_COLLECTION.flatMap((item) => item.slug ?? []);

const h2 = "font-display text-2xl font-bold tracking-tight sm:text-3xl";
const lead = "mt-2 max-w-2xl text-[13px] leading-relaxed sm:text-sm";
const textLink = "font-semibold underline underline-offset-2";

export default function DoomsdayPage() {
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />

      <PageIntro title="What to watch before Avengers: Doomsday">
        <p className="text-[var(--pt-ink)] sm:text-base">
          If you only have time for two things, watch Avengers: Endgame and Loki.
        </p>
        <p className="mt-1">
          New to the villain?{" "}
          <Link href="/doctor-doom" className={`${textLink} inline-block py-2`}>
            Meet Doctor Doom
          </Link>
        </p>
      </PageIntro>

      <section aria-labelledby="dates">
        <DoomsdayCountdown />
        <h2 id="dates" className="mt-6 font-display text-lg font-bold">
          Release dates
        </h2>
        <dl className="mt-2 max-w-xl text-[13px] sm:text-sm">
          {RELEASE_DATES.map((r) => (
            <div key={r.date} className="flex gap-4 border-t border-[var(--pt-ink)]/20 py-2">
              <dt className="w-32 shrink-0 font-bold sm:w-40">{r.date}</dt>
              <dd className="first-letter:uppercase">{r.places}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="short-list" className="mt-12">
        <h2 id="short-list" className={h2}>
          The short list
        </h2>
        <p className={`${lead} mb-5`}>
          Co-director Joe Russo{" "}
          <a href={RUSSO_INTERVIEW_URL} target="_blank" rel="noopener noreferrer" className={textLink}>
            told The Times
          </a>{" "}
          that Endgame and Loki are the two to see first. We added two films that introduce people in the Doomsday cast.
        </p>
        <ShortList />
      </section>

      <section aria-labelledby="disney-list" className="mt-14">
        <h2 id="disney-list" className={h2}>
          The full Disney+ list, in order
        </h2>
        <p className={lead}>
          These are the 15 titles in the official{" "}
          <a href={DISNEY_COLLECTION_URL} target="_blank" rel="noopener noreferrer" className={textLink}>
            Countdown to Avengers: Doomsday
          </a>{" "}
          collection, chosen by Disney+. The series VisionQuest was added later, in November 2026. Some titles may not be
          on Disney+ in your country.
        </p>
        <div className="mb-5 mt-4">
          <WatchedCount slugs={trackedSlugs} />
          <p className="mt-1 text-[12px] text-[var(--pt-muted)]">
            Each Loki season counts as one. X-Men and X2 are not counted. Your ticks are saved in this browser.
          </p>
        </div>
        <DisneyCollection />
      </section>

      <section aria-labelledby="faq" className="mt-14 max-w-2xl">
        <h2 id="faq" className={h2}>
          Common questions
        </h2>
        <div className="mt-4">
          {FAQ.map(({ q, a }) => (
            <div key={q} className="border-t-2 border-[var(--pt-ink)] py-4">
              <h3 className="font-display text-base font-bold sm:text-lg">{q}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed sm:text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
