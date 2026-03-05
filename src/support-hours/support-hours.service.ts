import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { SupportHours, SupportHoursDocument } from './schema/support-hours.schema';
import { Model } from 'mongoose';

@Injectable()
export class SupportHoursService {

  constructor(
    @InjectModel(SupportHours.name)
    private model: Model<SupportHoursDocument>
  ) {}

  async create(data: any) {
    const record = new this.model({
      ...data,
      logs: []
    });

    return record.save();
  }

  async findByClient(clientId: string) {
    return this.model.find({ clientId });
  }

  async addLog(id: string, log: any) {

    const record = await this.model.findById(id);

    if (!record)
      throw new NotFoundException('Record supporto non trovato');

    record.logs.push(log);

    await record.save();

    return record;
  }

  calculateRemaining(record: SupportHoursDocument) {

    const used = record.logs.reduce((sum, l) => sum + l.hours, 0);

    return record.purchasedHours - used;
  }

}