import type { Task } from "@/pages/s05/model";

export const getTasks = (): Task[] | [] => {
    const tasks = localStorage.getItem("tasks");
    return tasks ? JSON.parse(tasks) : []
}


export const updateTasks = (tasks: Task[]) => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
}