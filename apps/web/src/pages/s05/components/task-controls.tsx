import { Button } from "@workspace/ui/components/button";
import { Field, FieldLabel } from "@workspace/ui/components/field";
import { Switch } from "@workspace/ui/components/switch";
import { ArrowDownAZ, ArrowDownZA, ArrowUpDown } from "lucide-react";
import type { SortTaskType } from "../hooks/use-task";

type TaskControlsProps = SwitchIncompleteProps & TasksFilterProps;

export const TaskControls = ({
    setShowIncomplete,
    showIncomplete,
    sortTask,
    sortTaskBy

}: TaskControlsProps) => {
    return (
        <div className="flex justify-between bg-muted p-4 rounded-md">
            <SwitchIncomplete
                setShowIncomplete={setShowIncomplete}
                showIncomplete={showIncomplete}
            />
            <TasksFilter
                sortTask={sortTask}
                sortTaskBy={sortTaskBy}
            />
        </div>
    )
}



interface SwitchIncompleteProps {
    showIncomplete: boolean;
    setShowIncomplete: (val: boolean) => void;
}

const SwitchIncomplete = ({
    setShowIncomplete,
    showIncomplete
}: SwitchIncompleteProps) => {
    return (
        <Field
            orientation={"horizontal"}
            className="w-fit"
        >
            <Switch
                checked={showIncomplete}
                onCheckedChange={setShowIncomplete}
                id="switch-incomplete"
            />
            <FieldLabel
                htmlFor="switch-incomplete"
            >
                show only incomplete
            </FieldLabel>
        </Field>
    )
}







interface TasksFilterProps {
    sortTask: (sort: SortTaskType) => void;
    sortTaskBy: SortTaskType;
}

const TasksFilter = ({ sortTask, sortTaskBy }: TasksFilterProps) => {
    const onClickHandler = () => {
        if (sortTaskBy === "-1") return sortTask("AZ");

        if (sortTaskBy === "AZ") return sortTask("ZA");

        sortTask("-1")
    }
    return (
        <Button
            onClick={onClickHandler}
            variant={"outline"}
            size={"icon"}
        >
            {
                sortTaskBy === "-1"
                    ? <ArrowUpDown />
                    : sortTaskBy === "AZ"
                        ? <ArrowDownAZ />
                        : <ArrowDownZA />
            }
        </Button>
    )
}