import { ItemGroup } from "@workspace/ui/components/item";
import { useState } from "react";
import type { Task } from "../model";
import { EditTask } from "./edit-task";
import { TaskCard } from "./task-card";


interface Props {
    tasks: Task[];
    showIncomplete: boolean;
}


export const TaskList = ({
    tasks,
    showIncomplete,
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
                                    {...task}
                                />
                                : <TaskCard
                                    key={task.id}
                                    setEditTaskId={setEditTaskId}
                                    {...task}

                                />
                    )
            }

        </ItemGroup>
    )
}