import { Button } from "@workspace/ui/components/button";
import { FieldGroup, FieldLegend, FieldSet, FieldTitle } from "@workspace/ui/components/field";
import { Input } from "@workspace/ui/components/input";
import { Circle } from "lucide-react";
import type React from "react";
import type { NewTask } from "../model";


interface Props {
    addTask: (task: NewTask) => void;
}

export const TaskForm = ({
    addTask
}: Props) => {

    const onSubmitForm = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const Form = new FormData(e.currentTarget);

        const message = Form.get("message")?.toString().trim();
        const priority = Number(Form.get("priority"));

        if (!message || Number.isNaN(priority)) return;

        addTask({
            message,
            priority
        })

        e.currentTarget.reset()
    }

    return (
        <FieldSet className="border p-2 rounded-md">
            <FieldLegend className="flex gap-2 items-center ms-4 text-muted-foreground">
                <Circle className="stroke-current" />
                New Task
            </FieldLegend>

            <form onSubmit={onSubmitForm}>
                <FieldGroup>

                    <Input
                        name="message"
                        placeholder="write new task..."
                    />

                    <Input
                        name="priority"
                        type="number"
                        step={10}
                        min={0}
                        max={50}
                        placeholder="priority between 0-50"
                    />

                    <Button
                        type="submit"
                    >
                        Submit
                    </Button>
                </FieldGroup>
            </form>
        </FieldSet>
    )
}