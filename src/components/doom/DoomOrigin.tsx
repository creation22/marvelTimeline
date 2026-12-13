import Image from "next/image";
import { fatherSource, originSource, originSteps, type OriginStep } from "@/data/doom/origin";
import { DoomSection, SourceLink } from "./DoomSection";

const earlySteps = originSteps.slice(0, -1);
const throneStep = originSteps[originSteps.length - 1];

function StepHeading({ step }: { step: OriginStep }) {
  return (
    <div>
      <p className="text-xs text-[var(--doom-muted)] sm:text-sm">{step.place}</p>
      <h3 className="mt-1 font-display text-xl font-bold leading-tight tracking-[-0.02em] sm:text-2xl lg:text-4xl">{step.title}</h3>
    </div>
  );
}

function StepStory({ step }: { step: OriginStep }) {
  return (
    <div className="max-w-xl text-sm leading-relaxed sm:text-base">
      {step.story.map((paragraph, i) => (
        <p key={paragraph} className={i > 0 ? "mt-3" : undefined}>
          {paragraph}
        </p>
      ))}
      {step.versions && (
        <p className="mt-4 text-xs leading-relaxed text-[var(--doom-muted)] sm:text-sm">
          <strong className="text-[var(--doom-ink)]">Comics differ.</strong> {step.versions}
        </p>
      )}
      <p className="mt-2 flex flex-wrap gap-x-4">
        {step.sources.map((source) => (
          <SourceLink key={source.href} href={source.href}>
            {source.label}
          </SourceLink>
        ))}
      </p>
    </div>
  );
}

/** Large numeral, because the order matters. Read aloud too: the list has no browser markers of its own. */
function StepNumber({ n }: { n: number }) {
  return (
    <span className="font-display text-5xl font-bold leading-[0.8] tracking-[-0.05em] sm:text-7xl">
      {n}
    </span>
  );
}

export function DoomOrigin() {
  return (
    <DoomSection
      id="origin"
      title="His backstory in the comics"
      lead={
        <>
          This is the comics version, and the film version may be different. Doom first appeared in 1962. His full origin
          came two years later, in Fantastic Four Annual #2, and later comics added to it.
          <div>
            <SourceLink href={originSource.href}>{originSource.label}</SourceLink>
          </div>
        </>
      }
    >
      <ol>
        {earlySteps.map((step, i) => (
          <li
            key={step.title}
            className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-3 gap-y-3 border-t-2 border-[var(--doom-line)] py-7 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-x-6 sm:py-9 lg:grid-cols-[5rem_minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-x-8"
          >
            <StepNumber n={i + 1} />
            <StepHeading step={step} />
            <div className="col-start-2 lg:col-start-3">
              <StepStory step={step} />
            </div>
          </li>
        ))}

        <li className="grid border-2 border-[var(--doom-line)] bg-[var(--doom-panel)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <figure className="border-b-2 border-[var(--doom-line)] lg:border-b-0 lg:border-r-2">
            <Image
              src="/images/doom/doom-throne-hall.webp"
              alt="Doctor Doom at the foot of wide stone steps, with three masked figures and tall green and gold windows behind him"
              width={1000}
              height={1113}
              sizes="(max-width: 1024px) 100vw, 620px"
              className="h-auto w-full"
            />
            <figcaption className="bg-[var(--doom-bg)] px-4 py-2.5 text-xs text-[var(--doom-muted)]">
              The film&apos;s Doom, not a comics panel
            </figcaption>
          </figure>
          <div className="flex flex-col gap-4 p-4 py-7 sm:p-8 lg:justify-end">
            <StepNumber n={originSteps.length} />
            <StepHeading step={throneStep} />
            <StepStory step={throneStep} />
          </div>
        </li>
      </ol>

      <div className="mt-10 max-w-3xl sm:mt-14">
        <p className="text-base leading-relaxed sm:text-lg">
          <strong className="text-[var(--doom-green)]">Confirmed for the film:</strong> this Doom is a father who lost a
          child. That is not part of the origin above.
        </p>
        <div className="mt-2 flex flex-wrap items-baseline gap-x-6">
          <a
            href="#theories"
            className="inline-block py-2 font-bold underline underline-offset-4 hover:text-[var(--doom-green)]"
          >
            Read the fan theories
          </a>
          <SourceLink href={fatherSource.href}>{fatherSource.label}</SourceLink>
        </div>
      </div>
    </DoomSection>
  );
}
