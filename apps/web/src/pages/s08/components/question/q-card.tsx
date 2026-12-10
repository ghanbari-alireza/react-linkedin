import { Card } from "@workspace/ui/components/card"
import type { State } from "../../hooks/use-quiz"
import type { Question } from "../../question.type"
import { QContent } from "./q-content"
import { QHeader } from "./q-header"
interface Props {
  question: Question
  state: State
  onAnswer: (value: number) => void
}

export const QCard = ({ question, state, onAnswer }: Props) => {
  return (
    <Card>
      <QHeader state={state} />
      <QContent question={question} state={state} onAnswer={onAnswer} />
    </Card>
  )
}
