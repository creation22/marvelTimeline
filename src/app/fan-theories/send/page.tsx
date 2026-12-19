import Link from "next/link";
import { JsonLd } from "@/components/site/JsonLd";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { TheorySubmitForm } from "@/components/theories/TheorySubmitForm";
import { TIMELINE_CATALOG } from "@/data/catalog";
import { breadcrumbs, pageMetadata } from "@/lib/seo";
import { SUBMIT_URL } from "@/lib/theory-form";

export const metadata = pageMetadata({
  title: "Send Your Marvel Fan Theory",
  description:
    "Got a Marvel theory? Tell us what you think is going on in the MCU and why. We read every one and publish the best on our fan theories page.",
  path: "/fan-theories/send",
});

/** A to Z, so readers can find a title in a long list. */
const TITLES = TIMELINE_CATALOG.map(({ slug, title }) => ({ slug, title })).sort((a, b) => a.title.localeCompare(b.title));

const LINK = "font-bold text-[var(--pt-ink)] underline underline-offset-4";

export default function SendTheoryPage() {
  return (
    <PageShell>
      <JsonLd
        data={breadcrumbs({ name: "Fan theories", path: "/fan-theories" }, { name: "Send a theory", path: "/fan-theories/send" })}
      />
      <PageIntro title="Got a Marvel theory?">
        <p>
          Tell us what you think is going on and why. We read every one and put the best on{" "}
          <Link href="/fan-theories" className={LINK}>
            the fan theories page
          </Link>
          , with the name you choose.
        </p>
      </PageIntro>

      <section
        aria-label="Send your theory"
        className="max-w-3xl border-2 border-[var(--pt-ink)] bg-[var(--pt-ink)] p-5 text-white shadow-[4px_4px_0_var(--pt-red)] sm:p-7 [&>form]:mt-0"
      >
        <TheorySubmitForm titles={TITLES} fallback={SUBMIT_URL} />
      </section>
    </PageShell>
  );
}
