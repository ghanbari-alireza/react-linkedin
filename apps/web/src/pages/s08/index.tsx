import { Card, CardContent } from "@workspace/ui/components/card"
import { Banner } from "./components/banner"
import { ProgressBar } from "./components/progress-bar"
import { QCard } from "./components/question/q-card"
import { ResultView } from "./components/result-view"
import { TempCard } from "./components/temp-card"
import { useQuiz } from "./hooks/use-quiz"
import { Pagination } from "./components/pagination"

export default function S08() {
  const { dispatch, state, question } = useQuiz()
  const nextQ = () => dispatch({ type: "NEXT" })
  const prevQ = () => dispatch({ type: "PREV" })
  return (
    <div className="p-4">
      <Card>
        <TempCard dispatch={dispatch} state={state} />
        <ProgressBar />
        <Banner />
        <CardContent>
          {state.submitted ? (
            <ResultView />
          ) : (
            <QCard state={state} question={question} />
          )}
        </CardContent>
        <Pagination nextQ={nextQ} prevQ={prevQ} />
      </Card>
    </div>
  )
}
