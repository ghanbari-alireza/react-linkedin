import { createContext, useContext } from "react"
import type { Task } from "../model"

interface Props {
  toggleTaskDone: (id: number) => void
  removeTask: (id: number) => void
  editMessage: (task: Task) => void
}

export const TaskProvider = createContext<Props>({
  toggleTaskDone: () => {},
  removeTask: () => {},
  editMessage: () => {},
})

export const useTaskAction = () => useContext(TaskProvider)
