import Image from "next/image";
import { JsonLd } from "@/components/site/JsonLd";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { RaffleEntry } from "@/components/sponsor/RaffleEntry";
import { RAFFLE } from "@/data/raffle";
import { GLYTCH } from "@/data/sponsors";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Win a GLYTCH Energy Box",
  description: `Free raffle, open to US shipping addresses only (18+): ${RAFFLE.winners} winners each get a GLYTCH Energy box, with shipping covered.`,
  path: "/raffle",
});

// Rebuilt every hour, so the page closes the raffle without a new deploy
export const revalidate = 3600;

const RULES = [
  "Free to enter. You don't need to buy or donate anything, and doing so won't improve your chances.",
  "Open to US shipping addresses only (18+). You can enter from anywhere, but every winner's box ships to an address in the United States, so a winner without one passes the prize to the next person drawn.",
  "One entry per person.",
  `Each friend who enters through your share link gives you one extra chance, up to ${RAFFLE.maxExtra}. You have to enter yourself, and each friend counts once.`,
  `A tweet about the site that tags @${RAFFLE.x} gives you ${RAFFLE.perPost} extra chances, and so does an Instagram story that tags @${RAFFLE.instagram}. One of each counts. Put your username in your entry. If you win, we check the post, so leave the tweet up and keep a screenshot of the story.`,
  `A post about marveltimeline.space on any other app gives you ${RAFFLE.otherApp} extra chances. Put the link in your entry email or attach a screenshot. One post counts, and we check it if you win.`,
  `Entries close on ${RAFFLE.closesLabel}.`,
  `We draw ${RAFFLE.winners} winners on ${RAFFLE.drawLabel}. Your odds depend on how many people enter and how many extra chances they have.`,
  "The draw uses a public random number from drand.love that doesn't exist until then, so nobody can know or choose the winners in advance, us included.",
  "We email the winners. Anyone who doesn't reply within 5 days loses the prize to the next person drawn.",
  `Each winner gets one GLYTCH Energy box (60 servings, sells for $54.99) and picks a flavor: ${RAFFLE.flavors.slice(0, -1).join(", ")} or ${RAFFLE.flavors.at(-1)}.`,
  "We only ask winners for a US shipping address. We pass it to GLYTCH with the winner's name, email and flavor, and GLYTCH ships the box for free.",
  "We use your entry only for this raffle and delete it once the boxes have shipped.",
  "GLYTCH Energy has 120 mg of caffeine per serving.",
  "Run by Marvel Timeline, with prizes from GLYTCH Energy (6477 Crater Lake Highway, Medford, OR 97504). Not connected to Marvel, Disney, Instagram, X or WhatsApp. Void where prohibited.",
];

export default async function RafflePage() {
  const open = new Date() < new Date(RAFFLE.closesAt);
  return (
    <PageShell>
      <JsonLd data={breadcrumbs({ name: "Raffle", path: "/raffle" })} />
      <PageIntro title="Win a GLYTCH box">
        <p>
          Our sponsor GLYTCH Energy is giving {RAFFLE.winners} fans a box each, with shipping covered.
        </p>
        <p className="mt-1 font-bold text-[var(--pt-ink)]">Open to US shipping addresses only (18+).</p>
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
            <RaffleEntry />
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
