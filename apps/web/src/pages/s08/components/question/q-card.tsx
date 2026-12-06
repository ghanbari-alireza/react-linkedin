import {
    Card
} from "@workspace/ui/components/card";
import type { State } from "../../hooks/use-quiz";
import type { Question } from "../../question.type";
import { QContent } from "./q-content";
import { QHeader } from "./q-header";
interface Props {
  question: Question
  state: State
}

export const QCard = ({ question, state }: Props) => {
  return (
    <Card>
      <QHeader state={state} />
      <QContent question={question} state={state}/>
\    </Card>
  )
}
