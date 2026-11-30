import { useEffect, useReducer, useState } from "react";
import type { NewTask, Task } from "../model";
import { getTasks, updateTasks } from "@/utils/tasks-store";
import { taskReducer } from "./task-reducer";


export type SortTaskType = "AZ" | "ZA" | "-1";

export const useTasks = () => {
    const [tasks, dispatch] = useReducer(taskReducer, getTasks());

    const [showIncomplete, setShowIncomplete] = useState<boolean>(false);
    const [sortTaskBy, setSortTaskBy] = useState<SortTaskType>("-1");

    const sortTasks = (sortBy: SortTaskType) => {

        setSortTaskBy(sortBy);
        if (sortBy === "-1") return tasks;

        dispatch({ type: "SORT_TASKS", payload: sortBy })
    }

    const addTask = (task: NewTask) => {
        dispatch({ type: "CREATE", payload: task })
    }

    const toggleTaskDone = (id: number) => {
        dispatch({ type: "TOGGLE_COMPLETED", payload: id })
    }

    const removeTask = (id: number) => {
        dispatch({ type: "DELETE", payload: id })
    }

    const editMessage = (task: Task) => {
        dispatch({ type: "UPDATE", payload: task })
    }

    useEffect(() => {
        updateTasks(tasks)
    })


    return {
        tasks,
        showIncomplete,
        setShowIncomplete,
        sortTasks,
        sortTaskBy,
        addTask,
        toggleTaskDone,
        removeTask,
        editMessage
    }
}