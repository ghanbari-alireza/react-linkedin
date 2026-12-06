import type { State } from "../hooks/use-quiz";


export type Action =
    | { type: "ANSWER", payload: number }
    | { type: "NEXT" }
    | { type: "PREV" }
    | { type: "SUBMIT" }
    | { type: "TICK" }




export const quizReducer = (state: State, action: Action, questionLength: number) => {

    switch (action.type) {

        case "ANSWER": {
            const newAnswers = [...state.answers];
            newAnswers[state.currentQuestion] = action.payload;
            return { ...state, answers: newAnswers }
        }

        case "NEXT":
            return { ...state, currentQuestion: Math.min(state.currentQuestion + 1, questionLength - 1) }

        case "PREV":
            return { ...state, currentQuestion: Math.max(state.currentQuestion - 1, 0) }

        case "SUBMIT":
            return { ...state, submitted: true }

        case "TICK":
            return { ...state, timeLeft: Math.max(state.timeLeft - 1, 0) }

        default:
            return state
    }

}

