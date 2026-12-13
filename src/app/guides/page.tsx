import { GuideLink } from "@/components/guides/GuideLink";
import { JsonLd } from "@/components/site/JsonLd";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { WATCH_GUIDES, getGuideSummary, type WatchGuide } from "@/data/watch-guides";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Marvel Watch Guides",
  description:
    "Marvel watch orders for every kind of viewer: release order, both sagas, a short path for beginners, and lists that follow one character.",
  path: "/guides",
});

const GROUPS: { id: WatchGuide["group"]; heading: string }[] = [
  { id: "start", heading: "New to Marvel" },
  { id: "story", heading: "The whole story" },
  { id: "character", heading: "Follow one character" },
];

export default function GuidesPage() {
  return (
    <PageShell>
      <JsonLd data={breadcrumbs({ name: "Watch guides", path: "/guides" })} />
      <PageIntro title="Watch guides">
        Pick a list and tick titles off as you go. Your ticks are shared with the timeline and saved in this browser.
      </PageIntro>
      {GROUPS.map((group) => (
        <section key={group.id} className="mb-8 sm:mb-10">
          <h2 className="mb-3 font-display text-xl font-bold tracking-tight sm:text-2xl">{group.heading}</h2>
          {/* An odd last card takes the full row instead of leaving a hole. */}
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 sm:[&>li:last-child:nth-child(odd)]:col-span-2">
            {group.id === "story" && (
              <li>
                <GuideLink
                  href="/"
                  name="Chronological order"
                  meta="The main timeline"
                  text="For anyone who wants every title in the order the story happens. This one is our home page."
                />
              </li>
            )}
            {WATCH_GUIDES.filter((g) => g.group === group.id).map((guide) => (
              <li key={guide.slug}>
                <GuideLink
                  href={`/guides/${guide.slug}`}
                  name={guide.name}
                  meta={getGuideSummary(guide)}
                  text={guide.audience}
                />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </PageShell>
  );
}
