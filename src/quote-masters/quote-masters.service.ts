import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { QuoteMaster } from './schema/quote-master.schema';
import { Model } from 'mongoose';

@Injectable()
export class QuoteMastersService {

  constructor(
    @InjectModel(QuoteMaster.name)
    private model: Model<QuoteMaster>
  ) {}

  async create(data:any){
    return new this.model(data).save();
  }

  async findAll(){
    return this.model.find();
  }

  async findOne(id:string){
    return this.model.findById(id);
  }

  async update(id:string,data:any){
    return this.model.findByIdAndUpdate(id,data,{new:true});
  }

  async delete(id:string){
    return this.model.findByIdAndDelete(id);
  }

}