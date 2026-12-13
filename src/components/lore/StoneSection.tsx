import type { InfinityStone } from "@/data/infinity-stones";
import { characterThumb } from "@/lib/images";
import { textOn } from "./lore-colors";
import { CharacterLink, TitleLink } from "./LoreLinks";
import { StoneImage } from "./StoneImage";

export function StoneSection({ stone }: { stone: InfinityStone }) {
  const onColor = textOn(stone.color);
  return (
    <section id={stone.slug} aria-labelledby={`${stone.slug}-name`} className="pt-hard scroll-mt-28">
      <header className="flex border-b-2 border-[var(--pt-ink)]" style={{ background: stone.color, color: onColor }}>
        <div className="flex w-24 shrink-0 items-center justify-center border-r-2 border-[var(--pt-ink)] bg-[#1a1a1a] py-4 sm:w-40 sm:py-6">
          <StoneImage slug={stone.slug} className="h-20 w-auto sm:h-32" />
        </div>
        <div className="min-w-0 self-center p-4 sm:p-6">
          <h2 id={`${stone.slug}-name`} className="font-display text-[26px] font-bold leading-none tracking-tight sm:text-5xl">
            {stone.name}
          </h2>
          <p className="mt-2 max-w-2xl text-[13px] font-medium leading-relaxed sm:mt-3 sm:text-[15px]">{stone.power}</p>
        </div>
      </header>

      <div className="grid gap-8 p-4 sm:p-6 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] md:gap-10">
        <div>
          <h3 className="font-display text-lg font-bold">Who held it, in order</h3>
          <ol className="mt-3">
            {stone.holders.map((h, i) => (
              <li key={i} className="relative flex gap-3 pb-5 last:pb-0 sm:gap-4">
                {i < stone.holders.length - 1 && (
                  <span
                    className="absolute bottom-0 left-[19px] top-10 w-[3px]"
                    style={{ background: stone.color }}
                    aria-hidden
                  />
                )}
                {h.character ? (
                  // eslint-disable-next-line @next/next/no-img-element -- pre-sized 3 KB thumb
                  <img
                    src={characterThumb(h.character)}
                    alt=""
                    width={40}
                    height={40}
                    loading="lazy"
                    className="h-10 w-10 shrink-0 border-2 border-[var(--pt-ink)] object-cover object-top"
                  />
                ) : (
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[var(--pt-ink)] font-display text-base font-bold"
                    style={{ background: stone.color, color: onColor }}
                    aria-hidden
                  >
                    {h.name.replace("The ", "")[0]}
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-x-3">
                    <span className="flex min-h-9 items-center text-[15px] font-bold">
                      {h.character ? <CharacterLink slug={h.character} label={h.name} /> : h.name}
                    </span>
                    <span className="text-[12px] font-semibold text-[var(--pt-muted)]">{h.when}</span>
                  </div>
                  <p className="text-[13px] leading-relaxed">{h.how}</p>
                  <p className="text-[12px] text-[var(--pt-muted)]">
                    Seen in: <TitleLink slug={h.title} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <dl
          className="space-y-4 self-start border-2 border-[var(--pt-ink)] p-4 text-[13px] leading-relaxed"
          style={{ background: `color-mix(in srgb, ${stone.color} 14%, white)` }}
        >
          <Fact term="Held in">{stone.heldIn}</Fact>
          <Fact term="Where it ended up">{stone.fate}</Fact>
          <Fact term="The copy used in Endgame">{stone.borrowed}</Fact>
        </dl>
      </div>
    </section>
  );
}

function Fact({ term, children }: { term: string; children: string }) {
  return (
    <div>
      <dt className="font-display text-[15px] font-bold">{term}</dt>
      <dd className="mt-0.5">{children}</dd>
    </div>
  );
}
