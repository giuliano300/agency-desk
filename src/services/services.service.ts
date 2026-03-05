import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Service, ServiceDocument } from './schema/service.schema';
import { Model } from 'mongoose';

@Injectable()
export class ServicesService {

  constructor(
    @InjectModel(Service.name)
    private model:Model<ServiceDocument>
  ){}

  async create(data:any){
    const service = new this.model(data);
    return service.save();
  }

  async findAll(){
    return this.model.find().populate('clientId');
  }

  async findByClient(clientId:string){
    return this.model.find({clientId});
  }

  async update(id:string,data:any){

    const service = await this.model.findByIdAndUpdate(
      id,
      data,
      {new:true}
    );

    if(!service)
      throw new NotFoundException("Servizio non trovato");

    return service;
  }

  async delete(id:string){
    return this.model.findByIdAndDelete(id);
  }

}