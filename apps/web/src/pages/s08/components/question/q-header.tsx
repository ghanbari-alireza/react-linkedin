import {
  CardAction,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import type { State } from "../../hooks/use-quiz"
import { questions } from "../../questions.data"
import { formatTime } from "../../utils/format-time"

interface Props {
  state: State
}
export const QHeader = ({ state }: Props) => (
  <CardHeader>
    <CardTitle>Time left: {formatTime(state.timeLeft)}</CardTitle>
    <CardAction>
      Question {state.currentQuestion + 1} out of {questions.length}
    </CardAction>
  </CardHeader>
)
