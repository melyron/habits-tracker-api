import {
    Injectable,
    NestInterceptor,
    ExecutionContext,
    CallHandler,
    Logger,
    HttpException,
    InternalServerErrorException, NotFoundException
} from '@nestjs/common';
import { Observable, catchError, tap, throwError } from 'rxjs';
import { EntityNotFoundError, TypeORMError } from "typeorm";

@Injectable()
export class HttpInterceptor implements NestInterceptor {
    private readonly logger = new Logger(HttpInterceptor.name);

    intercept(_context: ExecutionContext, next: CallHandler): Observable<any> {
        const startTime = Date.now();
        const httpContext = _context.switchToHttp();
        const request = httpContext.getRequest();
        const response = httpContext.getResponse();

        return next.handle().pipe(
            tap(() => this.logger.log(`[${response.statusCode}] ${request.url} - ${Date.now() - startTime}ms`)),
            catchError(err => {
                if (err instanceof TypeORMError) {
                    if (err instanceof EntityNotFoundError) {
                        this.logger.log(`[404] [${request.method}] ${request.url} - ${Date.now() - startTime}ms`);
                        // @ts-ignore
                        return throwError(() => new NotFoundException(`${err.entityClass.name} not found`));
                    }
                }

                if (err instanceof HttpException) {
                    this.logger.log(`[${err.getStatus()}] [${request.method}] ${request.url} - ${Date.now() - startTime}ms`);
                    return throwError(() => err)
                }

                this.logger.error(`[${err.name}] ${request.url}`, err.stack);
                return throwError(() => new InternalServerErrorException());
            })
        );
    }
}