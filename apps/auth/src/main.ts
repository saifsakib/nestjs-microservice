import { NestFactory } from '@nestjs/core';
import { AuthModule } from './auth.module.js';
import { ConfigService } from '@nestjs/config';
import { Logger } from 'nestjs-pino';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AuthModule);
  app.use(new ValidationPipe({
    whitelist:true,
    forbidNonWhitelisted:true
  }));
  app.useLogger(app.get(Logger));
  const configService = app.get(ConfigService);
  const PORT = configService.get("PORT");
  await app.listen(PORT);
}
await bootstrap();
