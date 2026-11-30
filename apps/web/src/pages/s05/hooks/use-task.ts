import { useEffect, useState } from "react";
import type { NewTask, Task } from "../model";
import { getTasks, updateTasks } from "@/utils/tasks-store";


export type SortTaskType = "AZ" | "ZA" | "-1";

export const useTasks = () => {
    const [tasks, setTasks] = useState<Task[] | []>(getTasks());
    const [showIncomplete, setShowIncomplete] = useState<boolean>(false);
    const [sortTaskBy, setSortTaskBy] = useState<SortTaskType>("-1");

    const sortTasks = (sortBy: SortTaskType) => {

        setSortTaskBy(sortBy);
        if (sortBy === "-1") return tasks;

        setTasks([...tasks].sort((a, b) =>
            sortBy === "AZ"
                ?
                (a.priority - b.priority)
                :
                (b.priority - a.priority)
        ));
    }

    const addTask = (task: NewTask) => {

        const newTask = {
            completed: false,
            id: Date.now(),
            ...task
        } satisfies Task;


        setTasks(tasks => [...tasks, newTask])

    }

    const toggleTaskDone = (id: number) => {
        setTasks(tasks => tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task))
    }

    const removeTask = (id: number) => {
        setTasks(tasks => tasks.filter(task => task.id !== id))
    }

    const editMessage = (id: number, { message, priority }: NewTask) => {
        setTasks(tasks => tasks.map(task => task.id === id ? { ...task, message, priority } : task))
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