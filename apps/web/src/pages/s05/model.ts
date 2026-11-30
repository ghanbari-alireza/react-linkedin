
export interface Task {
    id: number;
    message: string;
    completed: boolean;
    priority: number
}

export type NewTask = Pick<Task, "message" | "priority">;

