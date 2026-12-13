import Image from "next/image";
import Link from "next/link";
import { ALLIES, CAST_SOURCES, LATER_NAMES, TEAMS, type CastMember, type Team } from "@/data/doom/rivals";
import { characterThumb } from "@/lib/images";
import { DoomSection, SourceLink } from "./DoomSection";

const ROW = "flex min-h-14 items-center gap-3 border-t border-[var(--doom-line)] py-1.5";

export function DoomRivals() {
  const total = TEAMS.reduce((sum, team) => sum + team.members.length, 0);
  return (
    <DoomSection
      id="rivals"
      title="Who stands against him"
      lead={`${total} announced actors, sorted by team. Being on this list means they are in the film. It does not say how big the part is. Names with a picture open a character page.`}
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_1fr] lg:gap-x-12">
        <div>
          <div className="relative aspect-[4/5] border-2 border-[var(--doom-line)] lg:aspect-[1000/1610]">
            <Image
              src="/images/doom/doomsday-heroes.webp"
              alt="Doctor Doom's masked face looms over Thor, Sam Wilson, Steve Rogers, Yelena Belova, Shuri, Professor X and others in a ruined city, with Sentinels behind them."
              fill
              sizes="(min-width: 1152px) 450px, (min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[center_40%]"
            />
          </div>
          <Allies />
        </div>

        <div className="space-y-9 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {TEAMS.map((team) => (
            <TeamRoster key={team.name} team={team} />
          ))}
        </div>

        <LaterNames />
      </div>

      <p className="mt-10 flex flex-wrap items-baseline gap-x-5 border-t border-[var(--doom-line)] pt-3 text-xs">
        <span>Sources, checked 13 December 2026:</span>
        {CAST_SOURCES.map((source) => (
          <SourceLink key={source.href} href={source.href}>
            {source.label}
          </SourceLink>
        ))}
      </p>
    </DoomSection>
  );
}

function TeamRoster({ team }: { team: Team }) {
  return (
    <section>
      <div className="flex items-baseline justify-between gap-4 border-t-2 border-[var(--doom-ink)] pt-2">
        <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{team.name}</h3>
        <span className="font-display text-2xl font-bold text-[var(--doom-muted)] sm:text-3xl">
          {team.members.length}
          <span className="sr-only"> people</span>
        </span>
      </div>
      <p className="mb-3 mt-1 text-xs leading-relaxed text-[var(--doom-muted)]">{team.note}</p>
      <ul className="grid grid-cols-2 gap-x-3 sm:gap-x-6">
        {team.members.map((member) => (
          <li key={member.character}>
            <Member member={member} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Member({ member }: { member: CastMember }) {
  const text = (
    <span className="min-w-0">
      <span className="block text-sm font-bold leading-snug group-hover:underline">
        {member.character}
        {member.alias && (
          <>
            {" "}
            <span className="font-normal sm:whitespace-nowrap text-[var(--doom-muted)]">/ {member.alias}</span>
          </>
        )}
      </span>
      <span className="block text-xs leading-snug text-[var(--doom-muted)]">{member.actor}</span>
    </span>
  );
  if (!member.slug) return <div className={ROW}>{text}</div>;
  return (
    <Link href={`/characters/${member.slug}`} className={`group ${ROW}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized 3 KB thumb */}
      <img
        src={characterThumb(member.slug)}
        alt=""
        width={44}
        height={44}
        loading="lazy"
        className="h-11 w-11 shrink-0 object-cover object-[center_15%]"
      />
      {text}
    </Link>
  );
}

function Allies() {
  return (
    <section className="mt-6 border-2 border-[var(--doom-green)] bg-[var(--doom-panel)] p-5">
      <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--doom-green)]">On his side</h3>
      <dl className="mt-3 space-y-4">
        {ALLIES.map((ally) => (
          <div key={ally.name}>
            <dt className="text-sm font-bold">{ally.name}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-[var(--doom-muted)]">
              {ally.text}
              <span className="block">
                <SourceLink href={ally.source.href}>{ally.source.label}</SourceLink>
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function LaterNames() {
  return (
    <details className="border-y-2 border-[var(--doom-line)]">
      <summary className="cursor-pointer py-4 font-display text-xl font-bold tracking-tight hover:text-[var(--doom-green)]">
        Added after the first list
      </summary>
      <p className="mb-4 mt-2 text-sm leading-relaxed text-[var(--doom-muted)]">
        Marvel named 26 actors next to Robert Downey Jr. on 26 March 2025. These seven came later. Doctor Strange,
        Spider-Man, Scarlet Witch, Deadpool and Wolverine are not on Marvel&apos;s cast list.
      </p>
      <dl>
        {LATER_NAMES.map((name) => (
          <div
            key={name.actor}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 border-t border-[var(--doom-line)] py-1.5"
          >
            <dt className="text-sm font-bold">{name.actor}</dt>
            <dd>
              <SourceLink href={name.source.href}>{name.source.label}</SourceLink>
            </dd>
            <dd className="col-span-2 text-xs leading-relaxed text-[var(--doom-muted)]">{name.how}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
