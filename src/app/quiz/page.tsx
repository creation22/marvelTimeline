import { QuizPage } from "@/components/quiz/QuizPage";
import { QUIZ_CHARACTERS } from "@/lib/quiz-characters";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Which Marvel Character Are You? Quiz",
  description: `Ten quick questions, ${QUIZ_CHARACTERS.length} possible results. Find out if you are most like Iron Man, Thor, Spider-Man, Loki, Wolverine, Black Widow or someone you did not expect.`,
  path: "/quiz",
});

export default function Page() {
  return <QuizPage />;
}
