import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggingMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const start = Date.now();

    // Mask API key if exists
    const apiKey = req.headers['ai-text-intelligence-api-key']
      ? '***' // never log real keys
      : null;

    res.on('finish', () => {
      const duration = Date.now() - start;

      console.log(
        `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} - ${res.statusCode} - ${duration}ms` +
          (apiKey ? ` | apiKey: ${apiKey}` : ''),
      );
    });

    next();
  }
}
