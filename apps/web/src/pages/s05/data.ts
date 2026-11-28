
export interface Task {
    id: number;
    message: string;
    completed: boolean;
    priority: number
}

export const data: Task[] = [
    {
        id: 1,
        completed: false,
        message: "learn linkedin",
        priority: 10
    },
    {
        id: 2,
        completed: false,
        message: "learn python",
        priority: 20
    },
    {
        id: 3,
        completed: true,
        message: "typewrite",
        priority: 0
    }
]
