import { Card, CardContent } from "@workspace/ui/components/card";
import type { Question } from "../../question.type";
import { AnswerList } from "./answer-list";
import { Header } from "./header";

interface Props {
  score: number
  length: number
  answers: number[]
  questions: Question[]
}

export const ResultView = ({ questions, answers, length, score }: Props) => {
  return (
    <Card>
      <Header score={score} total={length} />
      <CardContent>
        <AnswerList answers={answers} question={questions} />
      </CardContent>
    </Card>
  )
}
