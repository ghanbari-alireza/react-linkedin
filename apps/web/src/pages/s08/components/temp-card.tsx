import { Button } from "@workspace/ui/components/button";
import type { State } from "../hooks/use-quiz";
import type { Action } from "../utils/quiz-reducer";


type Props = {
    state: State;
    dispatch: (action: Action) => void;
}

export const TempCard = ({ state, dispatch }: Props) => {
    const prevQ = () => {
        dispatch({ type: "PREV" })
    };

    const nextQ = () => {
        dispatch({ type: "NEXT" })
    };
    return (
        <div>
            <Button onClick={() => console.log("state =>", state)}>
                log  state
            </Button>
            <Button onClick={() => console.log("answer =>", state.answers)}>
                log answers
            </Button>

            <div>
                <Button onClick={() => dispatch({ type: "ANSWER", payload: 0 })}>
                    answer 0
                </Button>

                <Button onClick={() => dispatch({ type: "ANSWER", payload: 1 })}>
                    answer 1
                </Button>

                <Button onClick={() => dispatch({ type: "ANSWER", payload: 2 })}>
                    answer 2
                </Button>

                <Button onClick={() => dispatch({ type: "ANSWER", payload: 3 })}>
                    answer 3
                </Button>
            </div>
            <div>
                <Button onClick={prevQ}>
                    prev
                </Button>

                <Button onClick={nextQ}>
                    next
                </Button>
            </div>
        </div>
    )
}