import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type SupportHoursDocument = SupportHours & Document;

@Schema({ timestamps: true })
export class SupportHours {

  @Prop({ type: Types.ObjectId, ref: 'Client', required: true })
  clientId: string;

  @Prop({ required: true })
  year: number;

  @Prop({ required: true })
  purchasedHours: number;

  @Prop([
    {
      date: Date,
      hours: Number,
      description: String
    }
  ])
  logs: {
    date: Date;
    hours: number;
    description: string;
  }[];
}

export const SupportHoursSchema = SchemaFactory.createForClass(SupportHours);