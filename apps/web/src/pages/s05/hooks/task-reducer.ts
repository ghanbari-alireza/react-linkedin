import { updateTasks } from "@/utils/tasks-store";
import type { NewTask, Task } from "../model";
import type { SortTaskType } from "./use-task";




type Action =
    | { type: "CREATE"; payload: NewTask }
    | { type: "UPDATE"; payload: Task }
    | { type: "DELETE"; payload: number }
    | { type: "TOGGLE_COMPLETED"; payload: number }
    | { type: "SORT_TASKS"; payload: SortTaskType }

type State = Task[];

export const taskReducer = (
    state: State,
    action: Action
): State => {

    let updatedTasks: State;

    switch (action.type) {
        case "CREATE":
            updatedTasks = [...state, {
                ...action.payload,
                completed: false,
                id: Date.now(),
            }];
            break;

        case "UPDATE":
            updatedTasks = state.map(task =>
                task.id === action.payload.id
                    ? { ...task, ...action.payload }
                    : task
            );
            break;

        case "DELETE":
            updatedTasks = state.filter(task => task.id !== action.payload);
            break;

        case "TOGGLE_COMPLETED":
            updatedTasks = state.map(task =>
                task.id === action.payload
                    ? { ...task, completed: !task.completed }
                    : task
            );
            break;

        case "SORT_TASKS":
            updatedTasks = state.sort((a, b) =>
                action.payload === "AZ"
                    ?
                    (a.priority - b.priority)
                    :
                    (b.priority - a.priority)
            )
            break;

        default:
            updatedTasks = state;
            break
    }

    updateTasks(updatedTasks)
    return updatedTasks

};