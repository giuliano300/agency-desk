import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { QuoteMastersService } from './quote-masters.service';

@Controller('quote-masters')
export class QuoteMastersController {

  constructor(private service: QuoteMastersService) {}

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

  @Put(':id')
  update(@Param('id') id:string,@Body() body:any){
    return this.service.update(id,body);
  }

  @Delete(':id')
  delete(@Param('id') id:string){
    return this.service.delete(id);
  }

}