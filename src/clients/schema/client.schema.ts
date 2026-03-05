import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ClientDocument = Client & Document;

@Schema({ timestamps: true })
export class Client {

  @Prop({ required: true })
  companyName: string;

  @Prop()
  address: string;

  @Prop()
  vatNumber: string;

  @Prop()
  taxCode: string;

  @Prop()
  pec: string;

  @Prop()
  sdi: string;

}

export const ClientSchema = SchemaFactory.createForClass(Client);