import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { Task, TaskStatus } from './task.interface.js';
import { tasks } from './tasks.data.js';

@Injectable()
export class TasksService {
  create(dto: CreateTaskDto): Task {
    const id = tasks.length === 0 ? 1 : Math.max(...tasks.map((task) => task.id)) + 1;
    const task: Task = {
      id,
      title: dto.title,
      description: dto.description,
      priority: dto.priority,
      status: TaskStatus.TODO,
    };
    tasks.push(task);
    return task;
  }

  findAll(status?: TaskStatus): Task[] {
    if (status) {
      return tasks.filter((task) => task.status === status);
    }
    return tasks;
  }

  findOne(id: number): Task {
    const task = tasks.find((item) => item.id === id);
    if (!task) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }
    return task;
  }

  update(id: number, dto: UpdateTaskDto): Task {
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

  remove(id: number): Task {
    const task = this.findOne(id);
    const index = tasks.findIndex((item) => item.id === id);
    tasks.splice(index, 1);
    return task;
  }

  updateStatus(id: number, status: TaskStatus): Task {
    const task = this.findOne(id);
    const nextStatus: Record<TaskStatus, TaskStatus | null> = {
      [TaskStatus.TODO]: TaskStatus.IN_PROGRESS,
      [TaskStatus.IN_PROGRESS]: TaskStatus.DONE,
      [TaskStatus.DONE]: null,
    };

    if (nextStatus[task.status] !== status) {
      throw new BadRequestException(
        `Status can only advance to the next stage`,
      );
    }

    task.status = status;
    return task;
  }

  getStats(): {
    total: number;
    todo: number;
    in_progress: number;
    done: number;
  } {
    return {
      total: tasks.length,
      todo: tasks.filter((task) => task.status === TaskStatus.TODO).length,
      in_progress: tasks.filter(
        (task) => task.status === TaskStatus.IN_PROGRESS,
      ).length,
      done: tasks.filter((task) => task.status === TaskStatus.DONE).length,
    };
  }
}
