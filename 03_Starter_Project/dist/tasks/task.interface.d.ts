export declare enum TaskPriority {
    LOW = "low",
    MEDIUM = "medium",
    HIGH = "high"
}
export declare enum TaskStatus {
    TODO = "todo",
    IN_PROGRESS = "in_progress",
    DONE = "done"
}
export interface Task {
    id: number;
    title: string;
    description?: string;
    priority: TaskPriority;
    status: TaskStatus;
}
