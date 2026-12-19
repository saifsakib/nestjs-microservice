import { Module } from '@nestjs/common';
import { ReservationsService } from './reservations.service.js';
import { ReservationsController } from './reservations.controller.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import Joi from 'joi';
import { DatabaseModule, LoggerModule } from '@app/common';
import { ReservationsDocument, ReservationsSchema } from './reservations.schema.js';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports:[
    ConfigModule.forRoot({
      isGlobal:true,
      validationSchema: Joi.object({
        PORT: Joi.number().required(),
        MONGODB_URI: Joi.string().required(),
        JWT_SECRET: Joi.string().required(),
        JWT_EXPIRATION: Joi.number().required(),
      })
    }),

    JwtModule.registerAsync({
      useFactory:(configService:ConfigService)=>({
        secret: configService.get("JWT_SECRET"),
        signOptions:{
          expiresIn: `${configService.get("JWT_EXPIRATION")}s`
        }
      }),
      inject:[ConfigService]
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
