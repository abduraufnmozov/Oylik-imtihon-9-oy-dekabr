import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getInfo(): { project: string; variant: number; student: string } {
    return {
      project: 'Task Management API',
      variant: 1,
      student: 'Abdurauf',
    };
  }
}
