import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ServiceDocument = Service & Document;

@Schema({ timestamps:true })
export class Service {

  @Prop({ type: Types.ObjectId, ref:'Client', required:true })
  clientId:string;

  @Prop()
  contractId:string;

  @Prop({ required:true })
  type:string;

  @Prop({ required:true })
  name:string;

  @Prop()
  startDate:Date;

  @Prop()
  expirationDate:Date;

}

export const ServiceSchema = SchemaFactory.createForClass(Service);