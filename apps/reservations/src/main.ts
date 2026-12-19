import { NestFactory } from '@nestjs/core';
import { ReservationsModule } from './reservations.module.js';
import { ConfigService } from '@nestjs/config';
import { Logger } from 'nestjs-pino';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from "cookie-parser"

async function bootstrap() {
  const app = await NestFactory.create(ReservationsModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist:true,
    forbidNonWhitelisted:true
  }));
  app.use(cookieParser())
  app.useLogger(app.get(Logger))
  const configService = app.get(ConfigService);
  const PORT = configService.get("PORT");
  await app.listen(PORT);
}
await bootstrap();
