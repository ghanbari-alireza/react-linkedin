import { useReducer } from "react"
import { questions } from "../questions.data"
import { quizReducer, type Action } from "../utils/quiz-reducer"

export type State = {
  currentQuestion: number
  answers: number[]
  submitted: boolean
  timeLeft: number
}

const initialState: State = {
  currentQuestion: 0,
  answers: Array(questions.length).fill(null),
  submitted: false,
  timeLeft: 57 * 60,
}

export const useQuiz = () => {
  const length = questions.length

  const [state, dispatch] = useReducer(
    (state: State, action: Action) => quizReducer(state, action, length),
    initialState
  )

  const question = questions[state.currentQuestion]

  const score = state.answers.reduce((acc, answer, i) => {
    return answer === questions[i].correctAnswer ? acc + 1 : acc
  }, 0)

  return {
    state,
    dispatch,
    question,
    length,
    score,
  }
}
