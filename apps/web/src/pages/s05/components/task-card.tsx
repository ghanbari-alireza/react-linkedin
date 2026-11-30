import { Button } from "@workspace/ui/components/button";
import { Item, ItemActions, ItemContent, ItemMedia, ItemTitle } from "@workspace/ui/components/item";
import { CircleCheck, CircleX, Edit, Trash } from "lucide-react";
import type { Task } from "../model";

type Props = {
    toggleTaskDone: (id: number) => void;
    removeTask: (id: number) => void;
    setEditTaskId: (id: number) => void;
} & Task

export const TaskCard = ({
    id,
    completed,
    message,
    priority,
    toggleTaskDone,
    removeTask,
    setEditTaskId
}: Props) => {

    return (
        <Item data-completed={completed} variant={"outline"} size={"sm"} className="group/todo">
            <ItemMedia>
                <div className="bg-muted p-1 rounded-full">
                    {priority}
                </div>
            </ItemMedia>
            <ItemContent>
                <ItemTitle className="group-data-[completed=true]/todo:line-through group-data-[completed=true]/todo:text-muted-foreground">
                    {message}
                </ItemTitle>
            </ItemContent>
            <ItemActions>
                <Button
                    size={"icon"}
                    variant={"outline"}
                    onClick={() => setEditTaskId(id)}
                >
                    <Edit />
                </Button>
                <Button
                    size={"icon"}
                    variant={"destructive"}
                    onClick={() => removeTask(id)}
                >
                    <Trash />
                </Button>
                <Button
                    size={"icon"}
                    variant={"secondary"}
                    onClick={() => toggleTaskDone(id)}
                >
                    {completed ? <CircleX /> : <CircleCheck />}
                </Button>
            </ItemActions>
        </Item>
    )
}