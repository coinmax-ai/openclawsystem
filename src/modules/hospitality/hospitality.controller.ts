import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { HospitalityService } from './hospitality.service';

@Controller('hospitality')
export class HospitalityController {
  constructor(private readonly hospitalityService: HospitalityService) {}

  @Post()
  async create(@Body() body: any) {
    return this.hospitalityService.createRequest(body);
  }

  @Get()
  async findByMarket(@Query('marketCaseId') marketCaseId: string) {
    return this.hospitalityService.findByMarket(marketCaseId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.hospitalityService.findOne(id);
  }
}
