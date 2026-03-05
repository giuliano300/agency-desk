import { Module } from '@nestjs/common';
import { QuoteMastersController } from './quote-masters.controller';
import { QuoteMastersService } from './quote-masters.service';
import { MongooseModule } from '@nestjs/mongoose';
import { QuoteMaster, QuoteMasterSchema } from './schema/quote-master.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: QuoteMaster.name, schema: QuoteMasterSchema }
    ])
  ],
  controllers: [QuoteMastersController],
  providers: [QuoteMastersService]
})
export class QuoteMastersModule {}
