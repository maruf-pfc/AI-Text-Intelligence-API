import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { AiModule } from './modules/ai/ai.module';
import { ThrottlerModule } from '@nestjs/throttler';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    ThrottlerModule.forRoot([
      {
        name: 'global',
        ttl: 60_000, // 60 seconds → MUST be ms
        limit: 10,   // 30 req/min per IP
      },
    ]),

    AiModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
