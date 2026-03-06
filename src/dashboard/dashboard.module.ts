import { Module } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { DashboardController } from './dashboard.controller';
import { MongooseModule } from '@nestjs/mongoose';

import { Quote, QuoteSchema } from '../quotes/schema/quote.schema';
import { Contract, ContractSchema } from '../contracts/schema/contract.schema';
import { Service, ServiceSchema } from '../services/schema/service.schema';
import { SupportHours, SupportHoursSchema } from '../support-hours/schema/support-hours.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Quote.name, schema: QuoteSchema },
      { name: Contract.name, schema: ContractSchema },
      { name: Service.name, schema: ServiceSchema },
      { name: SupportHours.name, schema: SupportHoursSchema }
    ])
  ],
  controllers: [DashboardController],
  providers: [DashboardService]
})
export class DashboardModule {}