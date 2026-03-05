import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Client } from './schema/client.schema';
import { Model } from 'mongoose';

@Injectable()
export class ClientsService {

  constructor(
    @InjectModel(Client.name)
    private clientModel: Model<Client>
  ) {}

  async create(data: any) {
    const client = new this.clientModel(data);
    return client.save();
  }

  async findAll() {
    return this.clientModel.find();
  }

  async findOne(id: string) {
    return this.clientModel.findById(id);
  }

}