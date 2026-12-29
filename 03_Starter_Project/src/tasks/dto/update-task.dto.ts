import { IsEnum, IsOptional, IsString, MinLength } from 'class-validator';
import { TaskPriority } from '../task.interface.js';

export class UpdateTaskDto {
  @IsOptional()
  @IsString()
  @MinLength(3)
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(TaskPriority)
  priority?: TaskPriority;
}
