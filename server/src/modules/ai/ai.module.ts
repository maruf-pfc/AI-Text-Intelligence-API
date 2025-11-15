import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AiController } from './ai.controller';
import { AiService } from './ai.service';
import { ApiKeyMiddleware } from '../../common/middleware/api-key.middleware';

@Module({
  controllers: [AiController],
  providers: [AiService],
})

export class AiModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(ApiKeyMiddleware).forRoutes(AiController);
  }
}