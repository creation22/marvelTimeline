import { Suspense } from "react";
import { FriendNote } from "@/components/quiz/FriendNote";
import { Quiz } from "@/components/quiz/Quiz";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Which Avenger Are You? Quiz",
  description:
    "Eight quick questions about everyday choices. Find out if you are most like Iron Man, Captain America, Thor, Hulk, Black Widow, Hawkeye, Spider-Man or Scarlet Witch.",
  path: "/quiz",
});

export default function QuizPage() {
  return (
    <PageShell>
      <PageIntro eyebrow="Quiz" title="Which Avenger are you?">
        <p>Eight questions about everyday choices. Pick the answer that sounds most like you.</p>
      </PageIntro>

      {/* Reads the URL in the browser, so only this note is left out of the static HTML. */}
      <Suspense fallback={null}>
        <FriendNote />
      </Suspense>

      <Quiz />

      <section className="mt-10 max-w-2xl sm:mt-12">
        <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">How it works</h2>
        <p className="mt-2 text-[13px] leading-relaxed text-[var(--pt-muted)] sm:text-sm">
          Each answer gives two points to one Avenger and one point to another. The highest score is your result. If there
          is a tie, your latest answers decide it. Your answers stay on this page and are not saved.
        </p>
      </section>
    </PageShell>
  );
}
