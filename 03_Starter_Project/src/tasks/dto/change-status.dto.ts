import { IsEnum, IsNotEmpty } from 'class-validator';
import { TaskStatus } from '../task.interface.js';

export class ChangeStatusDto {
  @IsNotEmpty()
  @IsEnum(TaskStatus)
  status: TaskStatus;
}
