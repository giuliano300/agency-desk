import { Controller, Delete, Get, Param } from '@nestjs/common';
import { ContractsService } from './contracts.service';

@Controller('contracts')
export class ContractsController {

  constructor(private service:ContractsService){}

  @Get()
  findAll(){
    return this.service.findAll();
  }

  @Get(":id")
  findOne(@Param("id") id:string){
    return this.service.findOne(id);
  }

  @Get("client/:clientId")
  findByClient(@Param("clientId") clientId:string){
    return this.service.findByClient(clientId);
  }

  @Delete(":id")
  delete(@Param("id") id:string){
    return this.service.delete(id);
  }

}