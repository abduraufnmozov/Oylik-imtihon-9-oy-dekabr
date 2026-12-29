import { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
interface InterceptorResponse {
    success: true;
    data: unknown;
    timestamp: string;
}
export declare class ResponseInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler): Observable<InterceptorResponse>;
}
export {};
