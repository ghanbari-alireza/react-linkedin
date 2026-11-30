import { Button } from "@workspace/ui/components/button";
import { Field, FieldGroup, FieldLabel } from "@workspace/ui/components/field";
import { Input } from "@workspace/ui/components/input";
import { Item, ItemActions, ItemContent } from "@workspace/ui/components/item";
import { Check, X } from "lucide-react";
import React from "react";
import type { Task } from "../model";

type Props = {
    setEditTaskId: (id: number | null) => void;
    editMessage: (task: Task) => void;

} & Task

export const EditTask = ({
    id,
    message,
    priority,
    completed,
    setEditTaskId,
    editMessage
}: Props) => {


    const onSubmitHandler = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const form = new FormData(e.currentTarget);

        const message = form.get("message")?.toString().trim();
        const priority = Number(form.get("priority"));

        if (!message || Number.isNaN(priority)) return;

        editMessage({ id, message, priority, completed });
        setEditTaskId(null);
    };


    return (
        <Item variant={"outline"} size={"sm"} className="group/todo">

            <ItemContent>
                <form
                    onSubmit={onSubmitHandler}
                    id="edit-form"
                >
                    <FieldGroup className="flex-row">
                        <Field>
                            <FieldLabel htmlFor="message">
                                task
                            </FieldLabel>
                            <Input
                                id="message"
                                placeholder="write task..."
                                defaultValue={message}
                                name="message"
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="priority">
                                priority
                            </FieldLabel>
                            <Input
                                id="priority"
                                name="priority"
                                placeholder="set priority between 0-50"
                                min={0}
                                max={50}
                                step={10}
                                type="number"
                                defaultValue={priority}
                            />
                        </Field>
                    </FieldGroup>
                </form>
            </ItemContent>
            <ItemActions>
                <Button
                    variant={"destructive"}
                    type="button"
                    onClick={() => setEditTaskId(null)}
                >
                    cancel
                    <X />
                </Button>
                <Button
                    size={"icon"}
                    type="submit"
                    form="edit-form"
                >
                    <Check />
                </Button>
            </ItemActions>
        </Item>
    )
}