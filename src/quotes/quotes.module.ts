import { Module } from '@nestjs/common';
import { QuotesController } from './quotes.controller';
import { QuotesService } from './quotes.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Quote, QuoteSchema } from './schema/quote.schema';
import { Counter, CounterSchema } from 'src/common/schema/counter.schema';
import { ContractsModule } from '../contracts/contracts.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Quote.name, schema: QuoteSchema },
      { name: Counter.name, schema: CounterSchema }
    ]),
    ContractsModule
  ],
  controllers: [QuotesController],
  providers: [QuotesService]
})
export class QuotesModule {}
