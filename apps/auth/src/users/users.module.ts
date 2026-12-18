import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { UsersController } from './users.controller.js';
import { DatabaseModule } from '@app/common';
import { UsersDocument, UsersSchema } from './users.schema.js';

@Module({
  imports:[
    DatabaseModule,
    DatabaseModule.forFeature([
      {name:UsersDocument.name,schema:UsersSchema}
    ]),
  ],
  controllers: [UsersController],
  providers: [
    UsersService,
  ],
})
export class UsersModule {}
