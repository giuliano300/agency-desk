import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Contract, ContractDocument } from './schema/contract.schema';
import { Model } from 'mongoose';

@Injectable()
export class ContractsService {

  constructor(
    @InjectModel(Contract.name)
    private model: Model<ContractDocument>
  ){}

  async create(data:any){
    const contract = new this.model(data);
    return contract.save();
  }

  async findAll(){
    return this.model
      .find()
      .populate('clientId')
      .populate('quoteId')
      .sort({createdAt:-1});
  }

  async findOne(id:string){

    const contract = await this.model
      .findById(id)
      .populate('clientId')
      .populate('quoteId');

    if(!contract)
      throw new NotFoundException("Contratto non trovato");

    return contract;
  }

  async findByClient(clientId:string){

    return this.model
      .find({clientId})
      .populate('quoteId')
      .sort({createdAt:-1});
  }

  async delete(id:string){

    const contract = await this.model.findByIdAndDelete(id);

    if(!contract)
      throw new NotFoundException("Contratto non trovato");

    return contract;
  }

}