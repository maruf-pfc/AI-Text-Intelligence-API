import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AiController } from './ai.controller';
import { AiService } from './ai.service';
import { ApiKeyMiddleware } from '../../common/middleware/api-key.middleware';
import { LoggingMiddleware } from 'src/common/middleware/logging.middleware';

@Module({
  controllers: [AiController],
  providers: [AiService],
})
export class AiModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggingMiddleware, ApiKeyMiddleware).forRoutes(AiController);
  }
}

// LoggingMiddleware should run BEFORE ApiKeyMiddleware so failures also get logged.
