import { ItemGroup } from "@workspace/ui/components/item";
import { TaskCard } from "./task-card";
import type { Task } from "../data";


interface Props {
    tasks: Task[];
    showIncomplete: boolean;
}


export const TaskList = ({ tasks, showIncomplete }: Props) => {
    return (
        <ItemGroup>

            {
                tasks
                    .filter(task => !showIncomplete || !task.completed)
                    .map(task => <TaskCard key={task.id} {...task} />)
            }

        </ItemGroup>
    )
}