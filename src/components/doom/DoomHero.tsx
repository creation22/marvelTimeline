import { Metal_Mania } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { DoomCountdown } from "./DoomCountdown";
import { DoomJumpNav } from "./DoomJumpNav";
import styles from "./DoomHero.module.css";

/** Torn gothic letters, used for this one title. */
const horror = Metal_Mania({ weight: "400", subsets: ["latin"], display: "swap" });

/**
 * Opening of the page: the whole of Doom, hood to boots, inside the first screen.
 * --fig-h is the screen height minus the site header and the jump links he stands on (on phones,
 * minus the title and clock instead). The links also keep the floating Support button off his boots.
 * On wide screens the title fills the empty space beside his hood, and the text below it stops
 * where his cape begins (the cut-out is 0.861 times as wide as it is tall).
 */
export function DoomHero() {
  return (
    <div>
      <div className="overflow-hidden bg-black [--fig-h:max(16rem,min(116vw,calc(100svh-21.5rem-13vw)))] sm:[--fig-h:max(16rem,calc(100svh-23rem-20vw))] lg:[--fig-h:clamp(30rem,calc(100svh-13.75rem),60rem)]">
        <div className="relative mx-auto max-w-[96rem] px-3 pb-8 pt-4 sm:px-6 lg:flex lg:min-h-[calc(var(--fig-h)+0.75rem)] lg:flex-col lg:justify-between lg:pb-4 lg:pt-6">
          <h1 className={`${horror.className} ${styles.title} whitespace-nowrap text-[17.2vw] uppercase leading-[0.86] text-[var(--doom-red)] lg:text-[min(17.5vw,calc(32svh-5.6rem),17.5rem)]`}>
            He is <span className="lg:block">coming</span>
          </h1>

          <div className="relative -mx-3 mt-2 flex justify-center sm:mx-0 lg:absolute lg:bottom-0 lg:right-6 lg:mt-0">
            <Image
              src="/images/doom/doom-figure.webp"
              alt="Doctor Doom standing at full height in his metal mask, armour, boots and long green cape"
              width={1119}
              height={1300}
              preload
              sizes="(max-width: 1023px) 100vw, 830px"
              className={`h-[var(--fig-h)] w-auto max-w-none ${styles.figure}`}
            />
          </div>

          <div className="relative mt-3 lg:mt-6 lg:w-[calc(100%-var(--fig-h)*0.861-1.5rem)]">
            <DoomCountdown />
            <p className="mt-6 max-w-3xl text-balance text-sm font-semibold leading-relaxed lg:mt-4">
              Robert Downey Jr. is Victor von Doom, better known as Doctor Doom, in{" "}
              <cite className="not-italic">Avengers: Doomsday</cite>.
            </p>
            <p className="mt-1 max-w-3xl lg:mt-0 text-sm leading-relaxed">
              In US cinemas 18 December 2026, earlier in some countries.{" "}
              <Link
                href="#release-dates"
                className="inline-flex min-h-9 items-center font-bold underline decoration-2 underline-offset-4 hover:no-underline"
              >
                See all release dates
              </Link>
            </p>
          </div>
        </div>
      </div>

      <DoomJumpNav />
    </div>
  );
}
