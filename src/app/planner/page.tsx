import { Planner } from "@/components/planner/Planner";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { getTimelineItems } from "@/lib/data";
import type { PlannerTitle } from "@/lib/planner";
import { pageMetadata } from "@/lib/seo";
import { getTitleDetails } from "@/lib/title-details";

export const metadata = pageMetadata({
  title: "Marvel Binge Planner: When Will You Finish?",
  description:
    "Pick what to watch, how long you have each day and a start date. Get a finish date and a day by day Marvel watch schedule.",
  path: "/planner",
});

const NOT_OUT_YET = "avengers-doomsday";

function getPlannerTitles(): PlannerTitle[] {
  return getTimelineItems()
    .filter((item) => item.slug !== NOT_OUT_YET)
    .map((item) => ({
      slug: item.slug,
      title: item.title.replace(" — ", ": "),
      type: item.mediaType,
      // By phase: the catalog files Black Widow (Phase 4) under the wrong saga
      saga: item.phase <= 3 ? "infinity" : "multiverse",
      minutes: getTitleDetails(item.slug)?.runtimeMinutes ?? null,
    }));
}

export default function PlannerPage() {
  return (
    <PageShell>
      <PageIntro eyebrow="Watch schedule" title="Marvel binge planner">
        <p>
          Choose what to watch and how much time you have each day. You get a finish date and a plan for every day. Avengers:
          Doomsday is not included because it is not out yet. Your choices are saved in this browser only.
        </p>
      </PageIntro>
      <Planner titles={getPlannerTitles()} />
    </PageShell>
  );
}
