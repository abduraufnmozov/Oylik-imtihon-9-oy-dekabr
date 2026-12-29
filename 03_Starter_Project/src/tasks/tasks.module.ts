import { Module } from '@nestjs/common';
import { TasksController } from './tasks.controller.js';
import { TasksService } from './tasks.service.js';
import { ApiKeyGuard } from './api-key.guard.js';
import { ResponseInterceptor } from './response.interceptor.js';

@Module({
  controllers: [TasksController],
  providers: [TasksService, ApiKeyGuard, ResponseInterceptor],
})
export class TasksModule {}
