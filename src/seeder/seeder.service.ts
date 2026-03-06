import { Injectable, OnModuleInit } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import * as bcrypt from "bcrypt";

@Injectable()
export class SeederService implements OnModuleInit {

  constructor(private usersService:UsersService){}

  async onModuleInit(){

    const admin = await this.usersService.findByEmail("admin@admin.com");

    if(admin){
      console.log("Admin già esistente");
      return;
    }

    const password = await bcrypt.hash("123456",10);

    await this.usersService.create({
      name:"Admin",
      email:"admin@admin.com",
      password,
      role:"admin"
    });

    console.log("Admin creato automaticamente");

  }

}