import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiKeyGuard } from './api-key.guard.js';
import { ChangeStatusDto } from './dto/change-status.dto.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { ResponseInterceptor } from './response.interceptor.js';
import { TaskStatus } from './task.interface.js';
import type { Task } from './task.interface.js';
import { TasksService } from './tasks.service.js';

@Controller('tasks')
@UseInterceptors(ResponseInterceptor)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  create(@Body() dto: CreateTaskDto): Task {
    return this.tasksService.create(dto);
  }

  @Get()
  findAll(@Query('status') status?: TaskStatus): Task[] {
    return this.tasksService.findAll(status);
  }

  @Get('stats')
  getStats(): {
    total: number;
    todo: number;
    in_progress: number;
    done: number;
  } {
    return this.tasksService.getStats();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Task {
    return this.tasksService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(ApiKeyGuard)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateTaskDto,
  ): Task {
    return this.tasksService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(ApiKeyGuard)
  remove(@Param('id', ParseIntPipe) id: number): Task {
    return this.tasksService.remove(id);
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ChangeStatusDto,
  ): Task {
    return this.tasksService.updateStatus(id, dto.status);
  }
}
