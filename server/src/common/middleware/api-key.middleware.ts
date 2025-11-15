import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class ApiKeyMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // Always lowercase! And it's ai-text-intelligence-api-key
    const apiKey = req.headers['ai-text-intelligence-api-key'];

    if (!apiKey || apiKey !== process.env.AI_API_KEY) {
      throw new UnauthorizedException('Invalid API Key');
    }

    next();
  }
}
