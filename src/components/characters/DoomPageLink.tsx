import Link from "next/link";

export function DoomPageLink() {
  return (
    <Link
      href="/doctor-doom"
      className="flex items-center justify-between gap-4 border-2 border-[var(--pt-ink)] bg-[var(--pt-ink)] p-4 text-white hover:bg-[var(--pt-lime)] hover:text-[var(--pt-ink)] sm:px-5"
    >
      <span>
        <span className="block font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">He is coming</span>
        <span className="mt-1 block text-balance text-[13px] leading-normal">
          <span className="underline underline-offset-4">See the Doctor Doom page</span>: his powers, backstory and fan theories
        </span>
      </span>
      <span aria-hidden className="text-2xl">
        →
      </span>
    </Link>
  );
}
