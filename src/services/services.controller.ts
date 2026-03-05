import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ServicesService } from './services.service';

@Controller('services')
export class ServicesController {

  constructor(private service:ServicesService){}

  @Post()
  create(@Body() body:any){
    return this.service.create(body);
  }

  @Get()
  findAll(){
    return this.service.findAll();
  }

  @Get("client/:clientId")
  findByClient(@Param("clientId") clientId:string){
    return this.service.findByClient(clientId);
  }

  @Put(":id")
  update(@Param("id") id:string,@Body() body:any){
    return this.service.update(id,body);
  }

  @Delete(":id")
  delete(@Param("id") id:string){
    return this.service.delete(id);
  }

}