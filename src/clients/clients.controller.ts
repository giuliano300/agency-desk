import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ClientsService } from './clients.service';

@Controller('clients')
export class ClientsController {

  constructor(private service: ClientsService) {}

  @Post()
  create(@Body() body:any){
    return this.service.create(body);
  }

  @Get()
  findAll(){
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id:string){
    return this.service.findOne(id);
  }

}