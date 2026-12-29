import { TaskPriority } from '../task.interface.js';
export declare class CreateTaskDto {
    title: string;
    description?: string;
    priority: TaskPriority;
}
