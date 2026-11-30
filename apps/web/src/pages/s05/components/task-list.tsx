import { ItemGroup } from "@workspace/ui/components/item";
import { TaskCard } from "./task-card";
import type { NewTask, Task } from "../model";
import { EditTask } from "./edit-task";
import { useState } from "react";


interface Props {
    tasks: Task[];
    showIncomplete: boolean;
    toggleTaskDone: (id: number) => void;
    removeTask: (id: number) => void;
    editMessage: (id: number, newTask: NewTask) => void;
}


export const TaskList = ({
    tasks,
    showIncomplete,
    toggleTaskDone,
    removeTask,
    editMessage
}: Props) => {
    const [editTaskId, setEditTaskId] = useState<number | null>(null);

    return (
        <ItemGroup>

            {
                tasks
                    .filter(task => !showIncomplete || !task.completed)
                    .map(
                        task =>
                            editTaskId === task.id
                                ? <EditTask
                                    setEditTaskId={setEditTaskId}
                                    editMessage={editMessage}
                                    {...task}
                                />
                                : <TaskCard
                                    key={task.id}
                                    toggleTaskDone={toggleTaskDone}
                                    removeTask={removeTask}
                                    setEditTaskId={setEditTaskId}
                                    {...task}

                                />
                    )
            }

        </ItemGroup>
    )
}