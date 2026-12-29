import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { Task, TaskStatus } from './task.interface.js';
export declare class TasksService {
    create(dto: CreateTaskDto): Task;
    findAll(status?: TaskStatus): Task[];
    findOne(id: number): Task;
    update(id: number, dto: UpdateTaskDto): Task;
    remove(id: number): Task;
    updateStatus(id: number, status: TaskStatus): Task;
    getStats(): {
        total: number;
        todo: number;
        in_progress: number;
        done: number;
    };
}
