import { NestFactory } from '@nestjs/core';
import { AuthModule } from './auth.module.js';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AuthModule);
  const configService = app.get(ConfigService);
  const PORT = configService.get("PORT");
  await app.listen(PORT);
}
await bootstrap();
