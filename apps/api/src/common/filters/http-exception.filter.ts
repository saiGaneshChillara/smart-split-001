import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import type { Request, Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const context = host.switchToHttp();
    const response = context.getResponse<Response>();
    const request = context.getRequest<Request>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    let message: string | string[] = 'Internal server error';

    if (exception instanceof HttpException && status < 500) {
      const body = exception.getResponse();

      if (typeof body === 'string') {
        message = body;
      } else if ('message' in body) {
        const value = body.message;

        if (typeof value === 'string') {
          message = value;
        } else if (
          Array.isArray(value) &&
          value.every((item) => typeof item === 'string')
        ) {
          message = value;
        }
      }
    }

    if (status >= 500) {
      this.logger.error(`${request.method} failed with status ${status}`);
    }

    response.status(status).json({
      success: false,
      statusCode: status,
      message,
      path: request.path,
      timestamp: new Date().toISOString(),
    });
  }
}
