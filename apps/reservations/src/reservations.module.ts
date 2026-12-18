import { Module } from '@nestjs/common';
import { ReservationsService } from './reservations.service.js';
import { ReservationsController } from './reservations.controller.js';
import { ConfigModule } from '@nestjs/config';
import Joi from 'joi';
import { DatabaseModule, LoggerModule } from '@app/common';
import { ReservationsDocument, ReservationsSchema } from './reservations.schema.js';

@Module({
  imports:[
    ConfigModule.forRoot({
      isGlobal:true,
      validationSchema: Joi.object({
        PORT: Joi.number().required(),
        MONGODB_URI: Joi.string().required()
      })
    }),
    DatabaseModule,
    DatabaseModule.forFeature([
      {name:ReservationsDocument.name,schema:ReservationsSchema}
    ]),
    LoggerModule
  ],
  controllers: [ReservationsController],
  providers: [
    ReservationsService,
  ],
})
export class ReservationsModule {}
