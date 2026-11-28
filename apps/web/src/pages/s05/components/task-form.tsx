import { InputGroup, InputGroupButton, InputGroupInput } from "@workspace/ui/components/input-group";


export const TaskForm = () => {
    return (
        <InputGroup>
            <InputGroupInput
                placeholder="write todo..."
            />
            <InputGroupButton size={"sm"} variant={"secondary"}>
                send
            </InputGroupButton>
        </InputGroup>
    )
}