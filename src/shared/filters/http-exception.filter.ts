import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus, Logger } from "@nestjs/common";
import { AbstractHttpAdapter } from "@nestjs/core";
import { STATUS_CODES } from "http";

interface IHttpExceptionResponse {
  statusCode: number;
  message: string | string[];
  error: string;
}

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {

  private readonly logger = new Logger(HttpExceptionFilter.name);
  constructor(private readonly httpAdapterHost: AbstractHttpAdapter) {}

  catch(exception: HttpException | Record<string, unknown>, host: ArgumentsHost) {

    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    let message: string | string[] = 'Internal server error';
    let statusCode = 502;

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
        message = (exceptionResponse as IHttpExceptionResponse).message || exception.message;
      } else {
        message = exception.message;
      }
    } else if (exception && typeof exception === 'object' && 'message' in exception) {
      message = String(exception.message);
    }

    this.logger.error({
      method: request.method,
      url: request.url,
      statusCode,
      message,
      error: exception instanceof HttpException ? exception.name : 'Error',
      timestamp: new Date().toISOString(),
      path: request.url,
    });

    const statusCodeKey = statusCode as keyof typeof STATUS_CODES;
    const statusCodeValue = STATUS_CODES[statusCodeKey];
    const statusMessage = statusCodeValue ? String(statusCodeValue) : undefined;

    const finalMessage: string | string[] = message || statusMessage || 'Internal Server Error';

    const responseBody: IHttpExceptionResponse = {
      statusCode,
      message: finalMessage,
      error: exception instanceof HttpException ? exception.name : 'Error',
    };

    return this.httpAdapterHost.reply(response, responseBody, statusCode);

  }
}