import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { GlobalExceptionFilter } from './common/filters/http-exception.filter';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';

// Swagger imports
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    cors: {
      origin: ['http://localhost:3000', 'http://localhost:3333'],
      credentials: true,
      methods: 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
      allowedHeaders:
        'Content-Type, Authorization, ai-text-intelligence-api-key',
    },
  });

  // -----------------------------
  // Global Pipes
  // -----------------------------
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: false,
      transform: true,
    }),
  );

  // -----------------------------
  // Filters & Interceptors
  // -----------------------------
  app.useGlobalFilters(new GlobalExceptionFilter());
  app.useGlobalInterceptors(new ResponseInterceptor());

  // -----------------------------
  // Swagger Setup
  // -----------------------------
  const config = new DocumentBuilder()
    .setTitle('AI Text Intelligence API')
    .setDescription(
      'LLM-Powered Text Intelligence API: Summarization, Extraction, Classification, Translation, Tone Rewriting',
    )
    .setVersion('1.0.0')
    // Add API Key as header (frontend → NestAPI)
    .addApiKey(
      {
        type: 'apiKey',
        name: 'ai-text-intelligence-api-key',
        in: 'header',
      },
      'apiKey', // must match @ApiSecurity('apiKey')
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api', app, document, {
    swaggerOptions: {
      persistAuthorization: true, // keeps API key saved on refresh
    },
  });

  // -----------------------------
  // Start Server
  // -----------------------------
  await app.listen(3334);
  console.log('🚀 Server running on http://localhost:3334');
  console.log('📘 Swagger Docs: http://localhost:3334/api');
}
bootstrap();
