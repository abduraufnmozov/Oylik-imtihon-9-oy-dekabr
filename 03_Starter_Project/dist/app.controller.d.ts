import { AppService } from './app.service.js';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getInfo(): {
        project: string;
        variant: number;
        student: string;
    };
}
