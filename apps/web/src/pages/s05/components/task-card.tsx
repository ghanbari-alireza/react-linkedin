import { Button } from "@workspace/ui/components/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemMedia,
  ItemTitle,
} from "@workspace/ui/components/item"
import { CircleCheck, CircleX, Edit, Trash } from "lucide-react"
import type { Task } from "../model"
import { useTaskAction } from "../hooks/use-task-action"

type Props = {
  setEditTaskId: (id: number) => void
} & Task

export const TaskCard = ({
  id,
  completed,
  message,
  priority,
  setEditTaskId,
}: Props) => {
  const { toggleTaskDone, removeTask } = useTaskAction()
  return (
    <Item
      data-completed={completed}
      variant={"outline"}
      size={"sm"}
      className="group/todo"
    >
      <ItemMedia>
        <div className="rounded-full bg-muted p-1">{priority}</div>
      </ItemMedia>
      <ItemContent>
        <ItemTitle className="group-data-[completed=true]/todo:text-muted-foreground group-data-[completed=true]/todo:line-through">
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
