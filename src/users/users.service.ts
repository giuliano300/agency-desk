import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './schema/user.schema';
import { Model } from 'mongoose';

@Injectable()
export class UsersService {

  constructor(
    @InjectModel(User.name)
    private model:Model<UserDocument>
  ){}

  async findByEmail(email:string){
    return this.model.findOne({email});
  }

  async create(data:any){
    const user = new this.model(data);
    return user.save();
  }

}