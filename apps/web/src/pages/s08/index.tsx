import { Card, CardContent } from "@workspace/ui/components/card"
import { Pagination } from "./components/pagination"
import { ProgressBar } from "./components/progress-bar"
import { QCard } from "./components/question/q-card"
import { ResultView } from "./components/result-view"
import { TempCard } from "./components/temp-card"
import { useQuiz } from "./hooks/use-quiz"
import { questions } from "./questions.data"

export default function S08() {
  const { dispatch, state, question, length, score } = useQuiz()
  const nextQ = () => dispatch({ type: "NEXT" })
  const prevQ = () => dispatch({ type: "PREV" })
  const handleAnswer = (index: number) =>
    dispatch({ type: "ANSWER", payload: index })

  return (
    <div className="px-4 py-8">
      <ProgressBar current={state.currentQuestion} total={length} />
      <Card>
        <TempCard dispatch={dispatch} state={state} />
        <CardContent>
          {state.submitted ? (
            <ResultView
              questions={questions}
              answers={state.answers}
              length={length}
              score={score}
            />
          ) : (
            <QCard state={state} question={question} onAnswer={handleAnswer} />
          )}
        </CardContent>
        <Pagination nextQ={nextQ} prevQ={prevQ} />
      </Card>
    </div>
  )
}
