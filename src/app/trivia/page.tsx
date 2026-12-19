import { TriviaPage } from "@/components/trivia/TriviaPage";
import { TRIVIA } from "@/data/trivia";
import { pageMetadata } from "@/lib/seo";
import { EXAM_LENGTH } from "@/lib/trivia";

export const metadata = pageMetadata({
  title: "Marvel Trivia Quiz: 10 Hard MCU Questions",
  description: `Think you know the MCU? Take a ${EXAM_LENGTH}-question Marvel exam drawn from ${TRIVIA.length} deep trivia questions, see your rank, and challenge your friends.`,
  path: "/trivia",
  image: "/trivia/10/card.png",
});

export default function Page() {
  return <TriviaPage />;
}
