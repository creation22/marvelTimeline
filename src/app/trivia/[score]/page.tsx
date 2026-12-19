import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TriviaPage } from "@/components/trivia/TriviaPage";
import { pageMetadata } from "@/lib/seo";
import { EXAM_LENGTH, parseScore, rankFor, SCORES } from "@/lib/trivia";

/* Where shared results lead, such as /trivia/7. It is the same exam, but the link preview shows the score card. */

export const dynamicParams = false;

export function generateStaticParams() {
  return SCORES.map((score) => ({ score: String(score) }));
}

type Props = { params: Promise<{ score: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const score = parseScore((await params).score);
  if (score === null) notFound();
  const card = `/trivia/${score}/card.png`;
  const base = pageMetadata({
    title: `I scored ${score}/${EXAM_LENGTH} on the Marvel exam. Can you beat it?`,
    description: `${rankFor(score).title}. Ten deep MCU questions, a new set every time. Take the exam and get your own score card.`,
    path: `/trivia/${score}`,
    image: card,
  });
  return {
    ...base,
    // Search engines should only list the exam once
    alternates: { canonical: "/trivia" },
    openGraph: {
      ...base.openGraph,
      // Facebook leaves the picture out of the first post of a link unless it knows the size
      images: [{ url: card, width: 1200, height: 630, alt: `${score} out of ${EXAM_LENGTH} on the Marvel exam` }],
    },
  };
}

export default async function Page({ params }: Props) {
  const score = parseScore((await params).score);
  if (score === null) notFound();
  return <TriviaPage friendScore={score} />;
}
