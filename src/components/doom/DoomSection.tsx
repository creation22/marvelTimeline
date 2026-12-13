import type { ReactNode } from "react";

interface Props {
  id: string;
  title: string;
  lead?: ReactNode;
  children: ReactNode;
}

/** One block of the Doctor Doom page: full-width rule, centred column, heading and lead. */
export function DoomSection({ id, title, lead, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 border-t-2 border-[var(--doom-line)]">
      <div className="mx-auto max-w-6xl px-3 py-14 sm:px-4 sm:py-20 md:px-6">
        <h2
          id={`${id}-title`}
          className="max-w-3xl font-display text-[clamp(1.9rem,6vw,3.5rem)] font-bold leading-none tracking-[-0.03em]"
        >
          {title}
        </h2>
        {lead && <div className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--doom-muted)] sm:text-base">{lead}</div>}
        <div className="mt-8 sm:mt-10">{children}</div>
      </div>
    </section>
  );
}

/** Small text link to where a fact came from. */
export function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block py-2.5 text-xs text-[var(--doom-muted)] underline underline-offset-2 hover:text-[var(--doom-green)]"
    >
      {children}
    </a>
  );
}
