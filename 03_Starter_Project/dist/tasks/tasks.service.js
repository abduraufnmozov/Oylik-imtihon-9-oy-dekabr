var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable, NotFoundException, } from '@nestjs/common';
import { TaskStatus } from './task.interface.js';
import { tasks } from './tasks.data.js';
let TasksService = class TasksService {
    create(dto) {
        const id = tasks.length === 0 ? 1 : Math.max(...tasks.map((task) => task.id)) + 1;
        const task = {
            id,
            title: dto.title,
            description: dto.description,
            priority: dto.priority,
            status: TaskStatus.TODO,
        };
        tasks.push(task);
        return task;
    }
    findAll(status) {
        if (status) {
            return tasks.filter((task) => task.status === status);
        }
        return tasks;
    }
    findOne(id) {
        const task = tasks.find((item) => item.id === id);
        if (!task) {
            throw new NotFoundException(`Task with id ${id} not found`);
        }
        return task;
    }
    update(id, dto) {
        const task = this.findOne(id);
        if (dto.title !== undefined) {
            task.title = dto.title;
        }
        if (dto.description !== undefined) {
            task.description = dto.description;
        }
        if (dto.priority !== undefined) {
            task.priority = dto.priority;
        }
        return task;
    }
    remove(id) {
        const task = this.findOne(id);
        const index = tasks.findIndex((item) => item.id === id);
        tasks.splice(index, 1);
        return task;
    }
    updateStatus(id, status) {
        const task = this.findOne(id);
        const nextStatus = {
            [TaskStatus.TODO]: TaskStatus.IN_PROGRESS,
            [TaskStatus.IN_PROGRESS]: TaskStatus.DONE,
            [TaskStatus.DONE]: null,
        };
        if (nextStatus[task.status] !== status) {
            throw new BadRequestException(`Status can only advance to the next stage`);
        }
        task.status = status;
        return task;
    }
    getStats() {
        return {
            total: tasks.length,
            todo: tasks.filter((task) => task.status === TaskStatus.TODO).length,
            in_progress: tasks.filter((task) => task.status === TaskStatus.IN_PROGRESS).length,
            done: tasks.filter((task) => task.status === TaskStatus.DONE).length,
        };
    }
};
TasksService = __decorate([
    Injectable()
], TasksService);
export { TasksService };
//# sourceMappingURL=tasks.service.js.map