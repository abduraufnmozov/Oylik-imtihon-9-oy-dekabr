import { Task, TaskPriority, TaskStatus } from './task.interface.js';

export const tasks: Task[] = [
  {
    id: 1,
    title: "Loyiha tuzilmasini o'rganish",
    description: 'NestJS loyiha tuzilmasini tahlil qilish',
    priority: TaskPriority.HIGH,
    status: TaskStatus.TODO,
  },
  {
    id: 2,
    title: 'Controller yaratish',
    description: 'Tasks controller endpointlarini yozish',
    priority: TaskPriority.MEDIUM,
    status: TaskStatus.IN_PROGRESS,
  },
  {
    id: 3,
    title: "DTO larni to'ldirish",
    description: "Validatsiya qoidalarini qo'llash",
    priority: TaskPriority.LOW,
    status: TaskStatus.DONE,
  },
];
