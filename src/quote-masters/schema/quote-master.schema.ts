import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type QuoteMasterDocument = QuoteMaster & Document;

@Schema({ timestamps: true })
export class QuoteMaster {

  @Prop({ required: true })
  name: string;

  @Prop()
  description: string;

  @Prop({ required: true })
  templateHtml: string;

  @Prop([String])
  variables: string[];

}

export const QuoteMasterSchema = SchemaFactory.createForClass(QuoteMaster);