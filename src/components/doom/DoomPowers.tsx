import { EVIDENCE_LABEL, FEATS, POWERS, WEAKNESS, type Evidence, type Feat, type Power } from "@/data/doom/powers";
import { DoomSection, SourceLink } from "./DoomSection";
import { PowerFigure } from "./PowerFigure";

export function DoomPowers() {
  return (
    <DoomSection
      id="powers"
      title="His powers"
      lead="Doom was not born with powers. He learned them, built them or took them. Each one below says whether the films and trailers have shown it, or whether it only comes from the comics."
    >
      <PowerFigure />

      <ol className="mt-10 border-t-2 border-[var(--doom-line)] lg:mt-14">
        {POWERS.map((power, i) => (
          <PowerRow key={power.id} power={power} number={i + 1} />
        ))}
      </ol>

      <h3 className="mt-16 font-display text-[clamp(1.6rem,5vw,2.5rem)] font-bold leading-none tracking-[-0.03em] sm:mt-24">
        How strong is he?
      </h3>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--doom-muted)] sm:text-base">
        In the comics, he has three times taken a power far bigger than his own. This is all from the comics, not the
        films.
      </p>
      <ol className="mt-8">
        {FEATS.map((feat) => (
          <FeatRow key={feat.year} feat={feat} />
        ))}
      </ol>

      <div className="mt-10 border-2 border-[var(--doom-ink)] p-5 sm:p-8 md:grid md:grid-cols-[2fr_3fr] md:gap-10">
        <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">{WEAKNESS.name}</h3>
        <div className="mt-4 space-y-4 text-sm leading-relaxed sm:text-base sm:leading-relaxed md:mt-0">
          {WEAKNESS.text.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="flex flex-wrap gap-x-5">
            {WEAKNESS.sources.map((source) => (
              <SourceLink key={source.href} href={source.href}>
                {source.label}
              </SourceLink>
            ))}
          </p>
        </div>
      </div>
    </DoomSection>
  );
}

const EVIDENCE_STYLE: Record<Evidence, string> = {
  seen: "border-[var(--doom-green)] bg-[var(--doom-green)] text-[var(--doom-bg)]",
  hinted: "border-[var(--doom-green)] text-[var(--doom-green)]",
  comics: "border-[var(--doom-muted)] text-[var(--doom-muted)]",
};

function PowerRow({ power, number }: { power: Power; number: number }) {
  return (
    <li
      id={`power-${power.id}`}
      className="scroll-mt-24 border-b-2 border-[var(--doom-line)] py-6 target:bg-[var(--doom-panel)] sm:py-8 md:grid md:grid-cols-[3.5rem_1fr_1fr] md:gap-x-8 lg:grid-cols-[3.5rem_15rem_1fr_1fr]"
    >
      <div className="flex gap-4 md:col-span-3 md:grid md:grid-cols-subgrid md:gap-x-8 lg:col-span-2">
        <span aria-hidden className="font-display text-4xl font-bold leading-none text-[var(--doom-green)] md:text-5xl">
          {number}
        </span>
        <div className="md:col-span-2 lg:col-span-1">
          <h3 className="font-display text-xl font-bold leading-tight sm:text-2xl">{power.name}</h3>
          <p className="mt-1 text-xs text-[var(--doom-muted)]">{power.part}</p>
          <p className={`mt-3 inline-block border-2 px-2 py-1 text-xs font-bold ${EVIDENCE_STYLE[power.evidence]}`}>
            {EVIDENCE_LABEL[power.evidence]}
          </p>
        </div>
      </div>
      <div className="mt-5 md:col-start-2 lg:col-start-3 lg:mt-0">
        <h4 className="text-xs font-bold text-[var(--doom-green)]">In the films and trailers</h4>
        <p className="mt-1.5 text-sm leading-relaxed">{power.screen}</p>
        <p className="flex flex-wrap gap-x-5">
          {power.screenSources?.map((source) => (
            <SourceLink key={source.href} href={source.href}>
              {source.label}
            </SourceLink>
          ))}
        </p>
      </div>
      <div className="mt-5 lg:mt-0">
        <h4 className="text-xs font-bold text-[var(--doom-muted)]">In the comics</h4>
        <p className="mt-1.5 text-sm leading-relaxed">{power.comics}</p>
        <SourceLink href={power.comicsSource.href}>{power.comicsSource.label}</SourceLink>
      </div>
    </li>
  );
}

function FeatRow({ feat }: { feat: Feat }) {
  return (
    <li className="border-l-2 border-[var(--doom-line)] pb-10 pl-5 last:pb-2 sm:pl-8 md:grid md:grid-cols-[11rem_1fr] md:gap-8">
      <p className="font-display text-5xl font-bold leading-none tracking-[-0.04em] text-[var(--doom-muted)] sm:text-6xl">
        {feat.year}
      </p>
      <div className="mt-3 max-w-2xl md:mt-0">
        <h4 className="font-display text-xl font-bold leading-tight sm:text-2xl">{feat.name}</h4>
        <p className="mt-2 text-sm leading-relaxed sm:text-base sm:leading-relaxed">{feat.text}</p>
        <details className="mt-2">
          <summary className="inline-block min-h-10 cursor-pointer py-2.5 text-sm font-bold text-[var(--doom-green)] underline underline-offset-4">
            How he loses it<span className="sr-only"> in {feat.issue}</span> (spoiler)
          </summary>
          <p className="pb-2 text-sm leading-relaxed">{feat.lost}</p>
        </details>
        <p className="flex flex-wrap items-baseline gap-x-5 text-xs text-[var(--doom-muted)]">
          {feat.issue}
          <SourceLink href={feat.source.href}>{feat.source.label}</SourceLink>
        </p>
      </div>
    </li>
  );
}
