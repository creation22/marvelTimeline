import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QuizPage } from "@/components/quiz/QuizPage";
import { QUIZ_CHARACTERS } from "@/lib/quiz-characters";
import { pageMetadata } from "@/lib/seo";

/* Where shared results lead, such as /quiz/thor. It is the same quiz, but the link preview shows the character's card. */

export const dynamicParams = false;

export function generateStaticParams() {
  return QUIZ_CHARACTERS.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const character = QUIZ_CHARACTERS.find((c) => c.slug === slug);
  if (!character) notFound();

  const base = pageMetadata({
    title: `I got ${character.name}. Which Marvel character are you?`,
    description: `Ten quick questions, ${QUIZ_CHARACTERS.length} possible results. Take the quiz and get your own card.`,
    path: `/quiz/${slug}`,
    image: `/quiz/${slug}/card.jpg`,
  });
  return {
    ...base,
    // Search engines should only list the quiz once
    alternates: { canonical: "/quiz" },
    openGraph: {
      ...base.openGraph,
      // Facebook leaves the picture out of the first post of a link unless it knows the size
      images: [{ url: `/quiz/${slug}/card.jpg`, width: 1200, height: 630, alt: `${character.name} card` }],
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const friend = QUIZ_CHARACTERS.find((c) => c.slug === slug);
  if (!friend) notFound();
  return <QuizPage friend={friend} />;
}
