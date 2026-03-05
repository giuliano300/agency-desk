import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { SupportHoursService } from './support-hours.service';

@Controller('support-hours')
export class SupportHoursController {

  constructor(private service: SupportHoursService) {}

  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @Get('client/:clientId')
  findByClient(@Param('clientId') clientId: string) {
    return this.service.findByClient(clientId);
  }

  @Post(':id/log')
  addLog(@Param('id') id: string, @Body() body: any) {
    return this.service.addLog(id, body);
  }

}