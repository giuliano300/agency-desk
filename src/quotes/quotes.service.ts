import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Quote, QuoteDocument } from './schema/quote.schema';
import { Counter, CounterDocument } from '../common/schema/counter.schema';
import { ContractsService } from '../contracts/contracts.service';

@Injectable()
export class QuotesService {

  constructor(
    @InjectModel(Quote.name)
    private readonly quoteModel: Model<QuoteDocument>,

    @InjectModel(Counter.name)
    private readonly counterModel: Model<CounterDocument>,

    private readonly contractsService: ContractsService
  ) {}

  /*
  -------------------------
  CALCOLO TOTALE
  -------------------------
  */

  private calculateTotal(
    items: { price: number; quantity: number }[],
    discount = 0,
    vat = 0
  ): number {

    let total = items.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);

    if (discount > 0) {
      total -= total * discount / 100;
    }

    if (vat > 0) {
      total += total * vat / 100;
    }

    return Number(total.toFixed(2));
  }

  /*
  -------------------------
  NUMERO PREVENTIVO
  -------------------------
  */

  private async getNextQuoteNumber(): Promise<string> {

    const year = new Date().getFullYear();

    const counter = await this.counterModel.findOneAndUpdate(
      { name: `quote_${year}` },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );

    const number = counter.seq.toString().padStart(4, '0');

    return `PRE-${year}-${number}`;
  }

  /*
  -------------------------
  CREA PREVENTIVO
  -------------------------
  */

  async create(data: any) {

    const number = await this.getNextQuoteNumber();

    const total = this.calculateTotal(
      data.items,
      data.discount,
      data.vat
    );

    const quote = new this.quoteModel({
      ...data,
      number,
      version: 1,
      total,
      status: 'draft'
    });

    return quote.save();
  }

  /*
  -------------------------
  APPROVA PREVENTIVO
  -------------------------
  */

  async approveQuote(id: string) {

    const quote = await this.quoteModel.findById(id);

    if (!quote) {
      throw new NotFoundException('Preventivo non trovato');
    }

    if (quote.status === 'approved') {
      return quote;
    }

    quote.status = 'approved';

    await quote.save();

    const contract = await this.contractsService.create({

      quoteId: quote._id,

      clientId: quote.clientId,

      contractNumber: `CTR-${Date.now()}`,

      startDate: new Date(),

      renewalType: 'yearly',

      services: quote.items.map(i => ({
        name: i.name
      }))
    });

    return {
      quote,
      contract
    };
  }

  /*
  -------------------------
  GET QUOTES
  -------------------------
  */

  async findAll() {
    return this.quoteModel
      .find()
      .populate('clientId')
      .populate('masterId')
      .sort({ createdAt: -1 });
  }

  async findOne(id: string) {

    const quote = await this.quoteModel
      .findById(id)
      .populate('clientId')
      .populate('masterId');

    if (!quote) {
      throw new NotFoundException('Preventivo non trovato');
    }

    return quote;
  }

}