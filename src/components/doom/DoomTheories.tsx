import type { ReactNode } from "react";
import {
  CHILD_CLAIM,
  CHILD_QUOTE,
  CLOSED_THEORIES,
  FACE_CLAIMS,
  SCAR_CLAIM,
  UNIVERSE_CLAIMS,
  WANT_THEORIES,
  type Claim,
  type TheorySource,
} from "@/data/doom/theories";
import { DoomSection, SourceLink } from "./DoomSection";

const QUESTION = "font-display text-[clamp(1.6rem,4vw,2.5rem)] font-bold leading-[1.05] tracking-[-0.03em]";
const IDEA = "font-display text-xl font-bold leading-tight text-[var(--doom-gold)] sm:text-2xl";
const DASHED = "border-dashed border-[var(--doom-gold)]";

/** Gold and dashed lines mean "not confirmed" here. Confirmed sections of the page use green and solid lines. */
export function DoomTheories() {
  return (
    <DoomSection
      id="theories"
      title="His speculated backstory"
      lead={
        <>
          <p className="font-display text-xl font-bold leading-snug text-[var(--doom-gold)] sm:text-2xl">
            Fan theories only. None of them is confirmed.
          </p>
          <p className="mt-3">Each one comes with the case for it and the case against it.</p>
        </>
      }
    >
      <div className={`border-t-2 pt-8 sm:pt-10 ${DASHED}`}>
        <h3 className="max-w-4xl font-display text-[clamp(2.1rem,7.5vw,5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
          Why does he have Tony Stark&apos;s face?
        </h3>
        <p className="mt-4 text-sm text-[var(--doom-muted)]">Three answers, and they cannot all be right.</p>
        <ol className="mt-6">
          {FACE_CLAIMS.map((claim) => (
            <li
              key={claim.idea}
              className="grid gap-5 border-t-2 border-[var(--doom-line)] py-7 lg:grid-cols-[19rem_1fr] lg:gap-10"
            >
              <Idea claim={claim} />
              <Argument claim={claim} />
            </li>
          ))}
        </ol>
      </div>

      <div className={`border-t-2 pb-12 pt-8 sm:pb-16 sm:pt-10 ${DASHED}`}>
        <h3 className={QUESTION}>How did he lose his child?</h3>
        <figure className="mt-6 sm:mt-8">
          <blockquote className="max-w-5xl font-display text-[clamp(2.5rem,9.5vw,6.75rem)] font-bold leading-[0.92] tracking-[-0.045em]">
            “{CHILD_QUOTE.text}”
          </blockquote>
          <figcaption className="mt-4 text-xs leading-relaxed text-[var(--doom-muted)]">{CHILD_QUOTE.by}</figcaption>
        </figure>
        <div className="mt-9 grid gap-5 sm:mt-12 lg:grid-cols-[19rem_1fr] lg:gap-10">
          <Idea claim={CHILD_CLAIM} />
          <Argument claim={CHILD_CLAIM} />
        </div>
      </div>

      <div className={`border-t-2 pb-12 pt-8 sm:pb-16 sm:pt-10 ${DASHED}`}>
        <h3 className={QUESTION}>What happened to his own universe?</h3>
        <div className="mt-7 grid md:grid-cols-[1fr_auto_1fr]">
          <UniverseSide claim={UNIVERSE_CLAIMS[0]} headingClass={`border-2 text-[var(--doom-gold)] ${DASHED}`} />
          <p className="flex items-center gap-4 py-6 font-display text-lg font-bold text-[var(--doom-muted)] before:h-0.5 before:flex-1 before:bg-[var(--doom-line)] after:h-0.5 after:flex-1 after:bg-[var(--doom-line)] md:flex-col md:px-8 md:py-0 md:before:h-auto md:before:w-0.5 md:after:h-auto md:after:w-0.5">
            or
          </p>
          <UniverseSide
            claim={UNIVERSE_CLAIMS[1]}
            headingClass="border-2 border-[var(--doom-gold)] bg-[var(--doom-gold)] text-[var(--doom-bg)]"
          />
        </div>
      </div>

      <div className={`border-t-2 pb-12 pt-8 sm:pb-16 sm:pt-10 ${DASHED}`}>
        <h3 className={QUESTION}>Did Franklin Richards fix his scarred face?</h3>
        <Sealed spoils={SCAR_CLAIM.spoils} about="this theory">
          <div className="grid gap-6 lg:grid-cols-[19rem_1fr] lg:gap-10">
            <Idea claim={SCAR_CLAIM} />
            <Argument claim={SCAR_CLAIM} />
          </div>
        </Sealed>
      </div>

      <div className={`border-t-2 pt-8 sm:pt-10 ${DASHED}`}>
        <h3 className={QUESTION}>What does he want from the heroes?</h3>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--doom-muted)]">
          These four start from an ending or a credit scene, so they stay closed until you open them.
        </p>
        <div className="mt-6 border-b-2 border-[var(--doom-line)]">
          {WANT_THEORIES.map((theory) => (
            <details key={theory.id} className="group border-t-2 border-[var(--doom-line)]">
              <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-4 hover:text-[var(--doom-gold)] [&::-webkit-details-marker]:hidden md:grid-cols-[1.2fr_1fr_3.5rem]">
                <h4 className="font-display text-xl font-bold leading-tight sm:text-2xl">{theory.title}</h4>
                <span className="row-start-2 text-xs leading-relaxed text-[var(--doom-muted)] md:row-start-1 md:col-start-2">
                  Spoils {theory.spoils}
                </span>
                <span className="text-right text-sm font-bold text-[var(--doom-gold)] md:col-start-3">
                  <span className="group-open:hidden">Open</span>
                  <span className="hidden group-open:inline">Close</span>
                </span>
              </summary>
              <div className="grid gap-6 pb-9 pt-3 lg:grid-cols-[19rem_1fr] lg:gap-10">
                <Idea claim={theory} />
                <Argument claim={theory} />
              </div>
            </details>
          ))}
        </div>
      </div>

      <div className="mt-12 sm:mt-16">
        <h3 className="font-display text-xl font-bold sm:text-2xl">Already ruled out</h3>
        <ul className="mt-4 grid gap-5">
          {CLOSED_THEORIES.map(({ idea, answer, source }) => (
            <li key={idea} className="border-l-2 border-[var(--doom-green)] pl-4 text-sm leading-relaxed sm:pl-5">
              <s className="text-[var(--doom-muted)]">{idea}</s>
              <p className="mt-1">{answer}</p>
              <SourceLink href={source.href}>{source.label}</SourceLink>
            </li>
          ))}
        </ul>
      </div>
    </DoomSection>
  );
}

function Idea({ claim }: { claim: Claim }) {
  return (
    <div>
      <p className={IDEA}>{claim.idea}</p>
      <p className="mt-3 max-w-prose text-sm leading-relaxed">{claim.detail}</p>
    </div>
  );
}

/** The objection sits lower and further in, like a reply to the first side. */
function Argument({ claim, stacked = false }: { claim: Claim; stacked?: boolean }) {
  return (
    <div>
      <div className={stacked ? undefined : "sm:grid sm:grid-cols-2"}>
        <div className={`border-l-2 py-1 pl-4 sm:pl-5 sm:pr-5 ${DASHED}`}>
          <Points label="Why people think so" points={claim.why} />
        </div>
        <div
          className={`ml-6 mt-4 self-start border-2 border-[var(--doom-line)] bg-[var(--doom-panel)] p-4 sm:p-5 ${stacked ? "sm:ml-10" : "sm:ml-0 sm:mt-12"}`}
        >
          <Points label="What speaks against it" points={claim.against} />
        </div>
      </div>
      <Sources sources={claim.sources} />
    </div>
  );
}

function Points({ label, points }: { label: string; points: string[] }) {
  return (
    <>
      <p className="text-sm font-bold">{label}</p>
      <ul className="mt-2 grid gap-2.5 text-sm leading-relaxed text-[var(--doom-muted)]">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </>
  );
}

/** Dashed frame for the universe that is gone, solid block for the one that is still there. */
function UniverseSide({ claim, headingClass }: { claim: Claim; headingClass: string }) {
  return (
    <div>
      <p
        className={`flex items-end p-4 font-display text-[clamp(1.5rem,3vw,2rem)] font-bold leading-[1.05] tracking-[-0.02em] sm:p-5 md:min-h-40 ${headingClass}`}
      >
        {claim.idea}
      </p>
      <p className="mb-5 mt-4 max-w-prose text-sm leading-relaxed">{claim.detail}</p>
      <Argument claim={claim} stacked />
    </div>
  );
}

function Sealed({ spoils, about, children }: { spoils: string; about: string; children: ReactNode }) {
  return (
    <details className="group mt-6">
      <summary className="inline-flex min-h-11 cursor-pointer list-none flex-wrap items-center gap-x-3 border-2 border-[var(--doom-gold)] px-4 py-2 text-sm font-bold hover:bg-[var(--doom-panel)] [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">Open {about}</span>
        <span className="hidden group-open:inline">Close {about}</span>
        <span className="text-xs font-normal text-[var(--doom-muted)]">Spoils {spoils}</span>
      </summary>
      <div className="mt-7">{children}</div>
    </details>
  );
}

function Sources({ sources }: { sources: TheorySource[] }) {
  return (
    <div className="mt-3 flex flex-wrap gap-x-5">
      {sources.map((source) => (
        <SourceLink key={source.href} href={source.href}>
          {source.label}
        </SourceLink>
      ))}
    </div>
  );
}
