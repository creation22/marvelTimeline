import Link from "next/link";
import { Gauntlet } from "@/components/lore/Gauntlet";
import { LINK, TitleLink } from "@/components/lore/LoreLinks";
import { StoneImage } from "@/components/lore/StoneImage";
import { StoneSection } from "@/components/lore/StoneSection";
import { JsonLd } from "@/components/site/JsonLd";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { INFINITY_STONES } from "@/data/infinity-stones";
import { moviePoster } from "@/lib/images";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Infinity Stones Explained: Who Held Each One",
  description:
    "All six MCU Infinity Stones: what each one does, what it was hidden in, everyone who held it in order, which film shows it, and where it ended up.",
  path: "/infinity-stones",
  image: moviePoster("avengers-infinity-war"),
});

const THANOS_ORDER = ["power", "space", "reality", "soul", "time", "mind"];

export default function InfinityStonesPage() {
  return (
    <PageShell>
      <JsonLd data={breadcrumbs({ name: "Infinity Stones", path: "/infinity-stones" })} />
      <div className="mb-10 grid items-center gap-6 lg:mb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-10">
        <PageIntro title="Infinity Stones explained">
          <p>
            Six stones, each with power over one part of the universe. Here is what each one does, who held it, and where
            it ended up.
          </p>
          <p className="mt-2 font-semibold text-[var(--pt-ink)]">
            Spoilers: this page gives away Avengers: Infinity War and Avengers: Endgame.
          </p>
        </PageIntro>
        <Gauntlet />
      </div>

      <section aria-labelledby="overview" className="mb-10">
        <h2 id="overview" className="font-display text-xl font-bold sm:text-2xl">
          Who held what
        </h2>
        <table className="pt-hard mt-3 w-full table-fixed border-collapse text-left text-[12px] leading-snug sm:text-[13px]">
          <thead className="bg-[var(--pt-ink)] text-white">
            <tr>
              <th scope="col" className="w-[27%] p-1.5 sm:w-[18%] sm:p-3">Stone</th>
              <th scope="col" className="w-[25%] p-1.5 sm:w-[22%] sm:p-3">Held in</th>
              <th scope="col" className="p-1.5 sm:p-3">Who had it, in order</th>
            </tr>
          </thead>
          <tbody>
            {INFINITY_STONES.map((s) => (
              <tr key={s.slug} className="border-t-2 border-[var(--pt-ink)]/15 align-top">
                <th scope="row" className="p-1.5 sm:p-3">
                  <span className="flex items-center gap-1.5">
                    <StoneImage slug={s.slug} className="h-6 w-auto" />
                    {s.name.replace(" Stone", "")}
                  </span>
                </th>
                <td className="p-1.5 sm:p-3">{s.heldIn}</td>
                <td className="p-1.5 sm:p-3">{s.summary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section aria-labelledby="thanos-order" className="mb-10 border-2 border-[var(--pt-ink)] bg-[#1a1a1a] p-4 text-white sm:p-6">
        <h2 id="thanos-order" className="font-display text-xl font-bold sm:text-2xl">
          The order Thanos got them
        </h2>
        <ol className="mt-4 grid grid-cols-3 gap-y-5 sm:grid-cols-6">
          {THANOS_ORDER.map((slug, i) => (
            <li key={slug}>
              <a href={`#${slug}-stone`} className="flex flex-col items-center gap-2 text-[13px] font-bold hover:underline">
                <StoneImage slug={`${slug}-stone`} className="h-16 w-auto sm:h-20" />
                <span className="capitalize">
                  {i + 1}. {slug}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <div className="space-y-6 sm:space-y-8">
        {INFINITY_STONES.map((s) => (
          <StoneSection key={s.slug} stone={s} />
        ))}
      </div>

      <section className="mt-10 max-w-2xl text-[13px] leading-relaxed sm:text-sm">
        <h2 className="font-display text-xl font-bold sm:text-2xl">Where are the Stones now?</h2>
        <p className="mt-2">
          The Stones of the main timeline are gone. Thanos used their own power to destroy them in 2018, soon after the
          Snap.
        </p>
        <p className="mt-2">
          The ones used in Endgame came from the past. Tony Stark used them to beat Thanos in 2023, and then Steve
          Rogers took them back to the times they came from.
        </p>
        <h3 className="mt-5 font-display text-base font-bold">Stones outside the main timeline</h3>
        <ul className="mt-1 list-disc space-y-1 pl-5">
          <li>
            <TitleLink slug="loki-s1" />: the Time Variance Authority keeps drawers full of Stones. They do not work
            there, so the staff use some as paperweights.
          </li>
          <li>
            <TitleLink slug="what-if-s1" />: one version of Ultron gets all six.
          </li>
          <li>
            <TitleLink slug="deadpool-wolverine" />: Cassandra Nova has a ring set with a Time Stone and a Reality
            Stone.
          </li>
        </ul>
        <p className="mt-5">
          Next: see{" "}
          <Link href="/events" className={LINK}>
            the major MCU events in order
          </Link>
          .
        </p>
      </section>
    </PageShell>
  );
}
