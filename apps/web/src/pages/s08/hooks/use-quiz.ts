import { useReducer } from "react";
import { questions } from "../questions.data";
import { quizReducer, type Action } from "../utils/quiz-reducer";


export type State = {
    currentQuestion: number;
    answers: number[];
    submitted: boolean;
    timeLeft: number;
}


const initialState: State = {
    currentQuestion: 0,
    answers: Array(questions.length).fill(null),
    submitted: false,
    timeLeft: 57 * 60,
}



export const useQuiz = () => {
    const [state, dispatch] = useReducer(
        (state: State, action: Action) => quizReducer(state, action, questions.length),
        initialState
    )


    const question = questions[state.currentQuestion]


    return {
        state,
        dispatch,
        question
    }
}