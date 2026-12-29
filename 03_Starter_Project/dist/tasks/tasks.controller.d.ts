import { ChangeStatusDto } from './dto/change-status.dto.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { TaskStatus } from './task.interface.js';
import type { Task } from './task.interface.js';
import { TasksService } from './tasks.service.js';
export declare class TasksController {
    private readonly tasksService;
    constructor(tasksService: TasksService);
    create(dto: CreateTaskDto): Task;
    findAll(status?: TaskStatus): Task[];
    getStats(): {
        total: number;
        todo: number;
        in_progress: number;
        done: number;
    };
    findOne(id: number): Task;
    update(id: number, dto: UpdateTaskDto): Task;
    remove(id: number): Task;
    updateStatus(id: number, dto: ChangeStatusDto): Task;
}
