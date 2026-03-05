import { Body, Controller, Param, Post } from '@nestjs/common';
import { QuotesService } from './quotes.service';

@Controller('quotes')
export class QuotesController {

  constructor(private service: QuotesService){}

  @Post()
  create(@Body() body:any){
    return this.service.create(body);
  }

  @Post(":id/approve")
    approve(@Param("id") id:string){
    return this.service.approveQuote(id);
    }
}