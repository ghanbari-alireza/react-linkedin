import { useState } from "react";
import { data, type Task } from "../data";


export type SortTaskType = "AZ" | "ZA" | "-1";

export const useTasks = () => {
    const [tasks, setTasks] = useState<Task[] | []>(data);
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




    return {
        tasks,
        showIncomplete,
        setShowIncomplete,
        sortTasks,
        sortTaskBy
    }
}