import { TaskControls } from "./components/task-controls";
import { TaskList } from "./components/task-list";
import { TaskForm } from "./components/task-form";
import { useTasks } from "./hooks/use-task";

export default function S05() {

    const { tasks,
        setShowIncomplete,
        showIncomplete,
        sortTasks,
        sortTaskBy,
        addTask,
        toggleTaskDone,
        removeTask,
        editMessage
    } = useTasks()

    return (
        <div className="p-4 space-y-4">
            <TaskForm
                addTask={addTask}
            />
            <TaskControls
                setShowIncomplete={setShowIncomplete}
                showIncomplete={showIncomplete}
                sortTask={sortTasks}
                sortTaskBy={sortTaskBy}
            />
            <TaskList
                tasks={tasks}
                showIncomplete={showIncomplete}
                toggleTaskDone={toggleTaskDone}
                removeTask={removeTask}
                editMessage={editMessage}
            />
        </div>
    )
}