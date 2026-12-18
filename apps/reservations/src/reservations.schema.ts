import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { SchemaTypes, Types } from "mongoose";
import { AbstractDocument } from '@app/common'
@Schema()
export class ReservationsDocument extends AbstractDocument {
    @Prop()
    timestamp:Date
    
    @Prop()
    startDate:Date
    
    @Prop()
    endDate:Date
    
    @Prop()
    userId:string

    @Prop()
    placeId:string

    @Prop()
    invoiceId:string
}

export const ReservationsSchema = SchemaFactory.createForClass(ReservationsDocument)