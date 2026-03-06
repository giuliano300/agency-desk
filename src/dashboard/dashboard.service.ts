import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Quote, QuoteDocument } from '../quotes/schema/quote.schema';
import { Contract, ContractDocument } from '../contracts/schema/contract.schema';
import { Service, ServiceDocument } from '../services/schema/service.schema';
import { SupportHours, SupportHoursDocument } from '../support-hours/schema/support-hours.schema';

@Injectable()
export class DashboardService {

  constructor(
    @InjectModel(Quote.name)
    private quoteModel: Model<QuoteDocument>,

    @InjectModel(Contract.name)
    private contractModel: Model<ContractDocument>,

    @InjectModel(Service.name)
    private serviceModel: Model<ServiceDocument>,

    @InjectModel(SupportHours.name)
    private supportModel: Model<SupportHoursDocument>
  ) {}

  async getKPI() {

    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0,0,0,0);

    const now = new Date();

    const quotesMonth = await this.quoteModel.countDocuments({
      createdAt: { $gte: startOfMonth }
    });

    const contractsActive = await this.contractModel.countDocuments();

    const expiringDate = new Date();
    expiringDate.setDate(now.getDate() + 30);

    const servicesExpiring = await this.serviceModel.countDocuments({
      expirationDate: {
        $gte: now,
        $lte: expiringDate
      }
    });

    const supportRecords = await this.supportModel.find();

    let remainingHours = 0;

    supportRecords.forEach(r => {

      const used = r.logs.reduce((sum,l)=> sum + l.hours ,0);

      remainingHours += (r.purchasedHours - used);

    });

    return {
      quotesMonth,
      contractsActive,
      servicesExpiring,
      remainingHours
    };

  }

}