import { Button } from "@workspace/ui/components/button";
import { Item, ItemActions, ItemContent, ItemMedia, ItemTitle } from "@workspace/ui/components/item";
import { Check, Trash, X } from "lucide-react";
import type { Task } from "../data";



export const TaskCard = ({ completed, message, priority }: Task) => {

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
                    variant={"destructive"}
                >
                    <Trash />
                </Button>
                <Button
                    size={"icon"}
                    variant={"secondary"}
                >
                    {completed ? <X /> : <Check />}
                </Button>
            </ItemActions>
        </Item>
    )
}