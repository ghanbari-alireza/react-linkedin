import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@workspace/ui/components/card";
import { AnswerFeedback } from "./answer-feedback";
interface Props {
  options: string[]
  correctAnswer: number
  userAnswer: number
  question: string
  explanation: string
}
export const AnswerCard = ({
  correctAnswer,
  options,
  userAnswer,
  question,
  explanation
}: Props) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
            {question}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <AnswerFeedback
          correctAnswer={correctAnswer}
          options={options}
          userAnswer={userAnswer}
        />
      </CardContent>
      <CardFooter>
        {explanation}
      </CardFooter>
    </Card>
  )
}
