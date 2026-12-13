import { TaskControls } from "./components/task-controls"
import { TaskList } from "./components/task-list"
import { TaskForm } from "./components/task-form"
import { useTasks } from "./hooks/use-task"
import { TaskProvider } from "./hooks/use-task-action"

export default function S05() {
  const {
    tasks,
    setShowIncomplete,
    showIncomplete,
    sortTasks,
    sortTaskBy,
    addTask,
    toggleTaskDone,
    removeTask,
    editMessage,
  } = useTasks()

  return (
    <div className="space-y-4 p-4">
      <TaskForm addTask={addTask} />
      <TaskControls
        setShowIncomplete={setShowIncomplete}
        showIncomplete={showIncomplete}
        sortTask={sortTasks}
        sortTaskBy={sortTaskBy}
      />
      <TaskProvider.Provider
        value={{ toggleTaskDone, removeTask, editMessage }}
      >
        <TaskList
          tasks={tasks}
          showIncomplete={showIncomplete}
        />
      </TaskProvider.Provider>
    </div>
  )
}
