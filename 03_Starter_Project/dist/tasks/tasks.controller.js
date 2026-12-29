var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, UseGuards, UseInterceptors, } from '@nestjs/common';
import { ApiKeyGuard } from './api-key.guard.js';
import { ChangeStatusDto } from './dto/change-status.dto.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { ResponseInterceptor } from './response.interceptor.js';
import { TaskStatus } from './task.interface.js';
import { TasksService } from './tasks.service.js';
let TasksController = class TasksController {
    tasksService;
    constructor(tasksService) {
        this.tasksService = tasksService;
    }
    create(dto) {
        return this.tasksService.create(dto);
    }
    findAll(status) {
        return this.tasksService.findAll(status);
    }
    getStats() {
        return this.tasksService.getStats();
    }
    findOne(id) {
        return this.tasksService.findOne(id);
    }
    update(id, dto) {
        return this.tasksService.update(id, dto);
    }
    remove(id) {
        return this.tasksService.remove(id);
    }
    updateStatus(id, dto) {
        return this.tasksService.updateStatus(id, dto.status);
    }
};
__decorate([
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateTaskDto]),
    __metadata("design:returntype", Object)
], TasksController.prototype, "create", null);
__decorate([
    Get(),
    __param(0, Query('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Array)
], TasksController.prototype, "findAll", null);
__decorate([
    Get('stats'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Object)
], TasksController.prototype, "getStats", null);
__decorate([
    Get(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Object)
], TasksController.prototype, "findOne", null);
__decorate([
    Patch(':id'),
    UseGuards(ApiKeyGuard),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateTaskDto]),
    __metadata("design:returntype", Object)
], TasksController.prototype, "update", null);
__decorate([
    Delete(':id'),
    UseGuards(ApiKeyGuard),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Object)
], TasksController.prototype, "remove", null);
__decorate([
    Patch(':id/status'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, ChangeStatusDto]),
    __metadata("design:returntype", Object)
], TasksController.prototype, "updateStatus", null);
TasksController = __decorate([
    Controller('tasks'),
    UseInterceptors(ResponseInterceptor),
    __metadata("design:paramtypes", [TasksService])
], TasksController);
export { TasksController };
//# sourceMappingURL=tasks.controller.js.map