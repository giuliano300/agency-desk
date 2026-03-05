import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Contract } from './schema/contract.schema';
import { Model } from 'mongoose';

@Injectable()
export class ContractsService {

  constructor(
    @InjectModel(Contract.name)
    private model: Model<Contract>
  ) {}

  async create(data:any){
    const contract = new this.model(data);
    return contract.save();
  }

}