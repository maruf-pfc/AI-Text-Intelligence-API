import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { ThrottlerException } from '@nestjs/throttler';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse();
    const req = ctx.getRequest();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: any = 'Internal server error';

    // 1️⃣ If Nest HttpException
    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const res = exception.getResponse();

      message =
        typeof res === 'string'
          ? res
          : res['message'] || res['error'] || res;
    }

    // 2️⃣ Throttler rate limit exception
    else if (exception instanceof ThrottlerException) {
      status = 429;
      message = 'Too many requests — slow down!';
    }

    // 3️⃣ Unknown error (fallback)
    else {
      message = exception?.message || 'Unexpected error occurred';
    }

    // Handle ValidationPipe errors: message may be array
    if (Array.isArray(message)) {
      message = message.join(', ');
    }

    res.status(status).json({
      status: 'error',
      message,
      path: req.url,
      timestamp: new Date().toISOString(),
    });
  }
}
