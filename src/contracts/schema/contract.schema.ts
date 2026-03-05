import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ContractDocument = Contract & Document;

@Schema({ timestamps: true })
export class Contract {

  @Prop()
  contractNumber: string;

  @Prop({ type: Types.ObjectId, ref: 'Quote' })
  quoteId: string;

  @Prop({ type: Types.ObjectId, ref: 'Client' })
  clientId: string;

  @Prop()
  type: string;

  @Prop()
  renewalType: string;

  @Prop()
  startDate: Date;

  @Prop()
  endDate: Date;

  @Prop([
    {
      name: String,
      expirationDate: Date
    }
  ])
  services: any[];

}

export const ContractSchema = SchemaFactory.createForClass(Contract);