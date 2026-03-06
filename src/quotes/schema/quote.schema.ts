import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type QuoteDocument = Quote & Document;

@Schema({ timestamps: true })
export class Quote {

  @Prop()
  number: string;

  @Prop()
  version: number;

  @Prop({ type: Types.ObjectId, ref: 'QuoteMaster' })
  masterId: string;

  @Prop({ type: Types.ObjectId, ref: 'Client' })
  clientId: string;

  @Prop([
    {
      name: String,
      quantity: Number,
      price: Number
    }
  ])
  items: any[];

  @Prop()
  discount: number;

  @Prop()
  vat: number;

  @Prop()
  total: number;

  @Prop({ default: 'draft' })
  status: string;


}

export const QuoteSchema = SchemaFactory.createForClass(Quote);