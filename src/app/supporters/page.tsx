import Image from "next/image";
import { JsonLd } from "@/components/site/JsonLd";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { SUPPORTERS } from "@/data/supporters";
import { breadcrumbs, pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Our Supporters",
  description: "The Marvel fans who help keep Marvel Timeline free and online for everyone. Thank you.",
  path: "/supporters",
});

export default function SupportersPage() {
  return (
    <PageShell>
      <JsonLd data={breadcrumbs({ name: "Supporters", path: "/supporters" })} />
      <PageIntro title="Our supporters">
        <p>
          These fans chipped in to keep this site free and online for everyone. Thank you, we love you 3000.
        </p>
      </PageIntro>

      <table className="w-full border-2 border-[var(--pt-ink)] bg-white text-left shadow-[4px_4px_0_var(--pt-ink)]">
        <caption className="sr-only">Everyone who has supported the site, first supporter first</caption>
        {/* On phones each row stacks, so the screenshot stays big enough to read */}
        <thead className="bg-[var(--pt-ink)] font-display text-sm text-white max-sm:sr-only">
          <tr>
            <th scope="col" className="px-5 py-3 font-bold">
              Supporter
            </th>
            <th scope="col" className="px-5 py-3 font-bold">
              Message
            </th>
            <th scope="col" className="px-5 py-3 font-bold">
              Since
            </th>
          </tr>
        </thead>
        <tbody>
          {SUPPORTERS.map(({ name, since, message, screenshot }, i) => (
            <tr
              key={`${name}-${i}`}
              className="border-b-2 border-[var(--pt-ink)] align-top last:border-b-0 max-sm:block max-sm:p-4"
            >
              <th scope="row" className="font-normal max-sm:block sm:p-5">
                <span className="block font-display text-xl font-bold leading-tight tracking-tight [overflow-wrap:anywhere]">
                  {name}
                </span>
                {i === 0 && <span className="mt-1 block text-[13px] text-[var(--pt-muted)]">First supporter</span>}
              </th>
              <td className="text-[13px] leading-relaxed max-sm:mt-3 max-sm:block sm:p-5 sm:text-sm">
                {screenshot ? (
                  <Image
                    {...screenshot}
                    alt={`Screenshot from Buy Me a Coffee. ${name} wrote: ${message}`}
                    // Already small, and compressing it again would blur the text
                    unoptimized
                    className="h-auto w-full max-w-[420px] border border-[var(--pt-ink)]/25"
                  />
                ) : (
                  message
                )}
              </td>
              <td className="text-[13px] max-sm:mt-3 max-sm:block sm:whitespace-nowrap sm:p-5 sm:text-sm">{since}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="mt-10 max-w-2xl text-[13px] leading-relaxed sm:mt-12 sm:text-sm">
        Want to be on this list? Support the site and we&apos;ll add your name. If you&apos;d rather use a nickname, or
        not be listed,{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="font-semibold underline decoration-2 underline-offset-4 hover:text-[var(--pt-red)]"
        >
          send us an email
        </a>
        .
      </p>
    </PageShell>
  );
}
