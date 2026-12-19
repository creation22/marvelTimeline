import type { Metadata } from "next";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { TheoryInbox } from "@/components/theories/TheoryInbox";
import { TIMELINE_CATALOG } from "@/data/catalog";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: `Theory inbox | ${SITE_NAME}`,
  robots: { index: false, follow: false },
};

const TITLES = Object.fromEntries(TIMELINE_CATALOG.map(({ slug, title }) => [slug, title]));

export default function TheoryInboxPage() {
  return (
    <PageShell>
      <PageIntro title="Theory inbox">
        <p>
          Theories readers sent in. Nothing here is on the site until you add it: press &quot;Copy for the site&quot;,
          paste it at the top of READER_THEORIES in src/data/fan-theories.ts, and publish.
        </p>
      </PageIntro>
      <TheoryInbox titles={TITLES} />
    </PageShell>
  );
}
