import Image from "next/image";
import { JsonLd } from "@/components/site/JsonLd";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { RAFFLE } from "@/data/raffle";
import { GLYTCH } from "@/data/sponsors";
import { breadcrumbs, pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Win a GLYTCH Energy Box",
  description: `Free raffle for fans in the United States: ${RAFFLE.winners} winners each get a GLYTCH Energy box, with shipping covered.`,
  path: "/raffle",
});

// Rebuilt every hour, so the page closes the raffle without a new deploy
export const revalidate = 3600;

const ENTRY_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(RAFFLE.emailSubject)}&body=${encodeURIComponent(
  "I'd like to enter the GLYTCH raffle.\n\nMy first name:\nMy US state:\n\nI live in the United States and I am 18 or older.\n"
)}`;

const RULES = [
  "Free to enter. You don't need to buy or donate anything, and doing so won't improve your chances.",
  "You must live in one of the 50 US states or Washington, D.C., and be 18 or older.",
  "One entry per person.",
  `Entries close on ${RAFFLE.closesLabel}.`,
  `We draw ${RAFFLE.winners} winners on ${RAFFLE.drawLabel}. Your odds depend on how many people enter.`,
  "The draw uses a public random number from drand.love that doesn't exist until then, so nobody can know or choose the winners in advance, us included.",
  "We email the winners. Anyone who doesn't reply within 5 days loses the prize to the next person drawn.",
  `Each winner gets one GLYTCH Energy box (60 servings, sells for $54.99) and picks a flavor: ${RAFFLE.flavors.slice(0, -1).join(", ")} or ${RAFFLE.flavors.at(-1)}.`,
  "We only ask winners for a shipping address. We pass it to GLYTCH with the winner's name, email and flavor, and GLYTCH ships the box for free.",
  "We use your entry only for this raffle and delete it once the boxes have shipped.",
  "GLYTCH Energy has 120 mg of caffeine per serving.",
  "Run by Marvel Timeline, with prizes from GLYTCH Energy (6477 Crater Lake Highway, Medford, OR 97504). Not connected to Marvel or Disney. Void where prohibited.",
];

export default async function RafflePage() {
  const open = new Date() < new Date(RAFFLE.closesAt);
  return (
    <PageShell>
      <JsonLd data={breadcrumbs({ name: "Raffle", path: "/raffle" })} />
      <PageIntro title="Win a GLYTCH box">
        <p>
          Our sponsor GLYTCH Energy is giving {RAFFLE.winners} fans in the United States a box each, with shipping
          covered.
        </p>
      </PageIntro>

      <div className="grid items-start gap-8 md:grid-cols-[280px_minmax(0,1fr)] md:gap-12">
        <a
          href={GLYTCH.url}
          target="_blank"
          rel="noopener sponsored"
          className="group block max-w-[280px] border-2 max-md:order-last border-[var(--pt-ink)] bg-white p-5 shadow-[4px_4px_0_var(--pt-ink)]"
        >
          <Image src={GLYTCH.logo!} alt="GLYTCH Energy" width={528} height={528} sizes="240px" className="h-auto w-full" />
          <span className="mt-4 block text-sm leading-relaxed">{GLYTCH.tagline}</span>
          <span className="mt-2 block text-sm font-bold underline underline-offset-4 group-hover:text-[var(--pt-red)]">
            Visit glytchenergy.com
          </span>
        </a>

        <div className="max-w-2xl text-sm leading-relaxed">
          {open ? (
            <>
              <h2 className="font-display text-2xl font-bold tracking-tight">How to enter</h2>
              <p className="mt-2">
                Send us an email with your first name and your US state. That&apos;s your entry.
              </p>
              <a
                href={ENTRY_HREF}
                className="mt-4 inline-flex min-h-12 items-center justify-center border-2 border-[var(--pt-ink)] bg-[var(--pt-amber)] px-5 text-sm font-bold shadow-[3px_3px_0_var(--pt-ink)] transition-[transform,box-shadow] hover:translate-x-px hover:translate-y-px hover:shadow-[2px_2px_0_var(--pt-ink)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
              >
                Enter by email
              </a>
              <p className="mt-4 text-[13px] text-[var(--pt-muted)]">
                Button not working? Write to <span className="font-semibold text-[var(--pt-ink)] [overflow-wrap:anywhere]">{CONTACT_EMAIL}</span>{" "}
                with the subject &ldquo;{RAFFLE.emailSubject}&rdquo;.
              </p>
            </>
          ) : (
            <>
              <h2 className="font-display text-2xl font-bold tracking-tight">This raffle has closed</h2>
              <p className="mt-2">Thank you to everyone who entered. We email the winners directly.</p>
            </>
          )}

          <h2 className="mt-10 font-display text-2xl font-bold tracking-tight">Rules</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {RULES.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>
      </div>
    </PageShell>
  );
}
