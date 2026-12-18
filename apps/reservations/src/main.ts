import { NestFactory } from '@nestjs/core';
import { ReservationsModule } from './reservations.module.js';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(ReservationsModule);
  const configService = app.get(ConfigService);
  const PORT = configService.get("PORT");
  await app.listen(PORT);
}
await bootstrap();
