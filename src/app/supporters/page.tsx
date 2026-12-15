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

      {/* Set like the end credits of a film */}
      <section
        aria-labelledby="credits"
        className="border-2 border-[var(--pt-ink)] bg-[var(--pt-ink)] px-4 py-12 text-center text-white shadow-[6px_6px_0_var(--pt-red)] sm:px-8 sm:py-20"
      >
        <h2 id="credits" className="font-display text-base font-bold text-[var(--pt-lime)] sm:text-lg">
          With thanks to
        </h2>
        {SUPPORTERS.length > 0 ? (
          <ol className="mt-6 space-y-10 sm:mt-8 sm:space-y-14">
            {SUPPORTERS.map(({ name, since, message }, i) => (
              <li key={`${name}-${i}`}>
                <p className="font-display text-[clamp(2.25rem,9vw,5rem)] font-bold leading-none tracking-[-0.03em] text-balance [overflow-wrap:anywhere]">
                  {name}
                </p>
                {message && (
                  <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed sm:text-lg">“{message}”</p>
                )}
                <p className="mt-3 text-[13px] text-white/75 sm:text-sm">
                  {i === 0 ? `Our very first supporter, ${since}` : since}
                </p>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-6 text-[15px] sm:text-lg">The first name goes here.</p>
        )}
      </section>

      <p className="mt-10 max-w-2xl text-[13px] leading-relaxed sm:mt-12 sm:text-sm">
        Want to be in the credits? Support the site and we&apos;ll add your name. If you&apos;d rather use a nickname, or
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
