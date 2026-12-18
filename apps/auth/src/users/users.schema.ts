import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { SchemaTypes, Types } from "mongoose";
import { AbstractDocument } from '@app/common'
@Schema()
export class UsersDocument extends AbstractDocument {
    @Prop()
    email:string

    @Prop()
    password:string
}

export const UsersSchema = SchemaFactory.createForClass(UsersDocument)