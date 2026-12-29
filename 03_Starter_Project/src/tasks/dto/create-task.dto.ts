import { IsEnum, IsOptional, IsString, MinLength } from 'class-validator';
import { TaskPriority } from '../task.interface.js';

export class CreateTaskDto {
  @IsString()
  @MinLength(3)
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsEnum(TaskPriority)
  priority: TaskPriority;
}
