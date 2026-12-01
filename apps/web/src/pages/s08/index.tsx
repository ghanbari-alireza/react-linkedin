import { Banner } from "./components/banner";
import { ProgressBar } from "./components/progress-bar";
import { QCard } from "./components/q-card";
import { TempCard } from "./components/temp-card";
import { useQuiz } from "./hooks/use-quiz";


export default function S08() {
    const {
        dispatch,
        state,
        question
    } = useQuiz();




    return (
        <div>
            <TempCard dispatch={dispatch} state={state} />
            <ProgressBar />
            <Banner />
            <QCard question={question} />
        </div>
    )
}