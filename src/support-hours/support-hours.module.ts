import { Module } from '@nestjs/common';
import { SupportHoursService } from './support-hours.service';
import { SupportHoursController } from './support-hours.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { SupportHours, SupportHoursSchema } from './schema/support-hours.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: SupportHours.name, schema: SupportHoursSchema }
    ])
  ],
  controllers: [SupportHoursController],
  providers: [SupportHoursService]
})
export class SupportHoursModule {}