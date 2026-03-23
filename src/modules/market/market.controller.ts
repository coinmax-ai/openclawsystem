import { Controller, Get, Post, Body, Param, Put, Query } from '@nestjs/common';
import { MarketService } from './market.service';
import { CreateMarketCaseDto } from './dto/create-market-case.dto';
import { MarketCaseStatus } from '@prisma/client';

@Controller('market')
export class MarketController {
  constructor(private readonly marketService: MarketService) {}

  @Post()
  async create(@Body() createDto: CreateMarketCaseDto) {
    return this.marketService.create(createDto);
  }

  @Get()
  async findAll() {
    return this.marketService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.marketService.findOne(id);
  }

  @Put(':id/status')
  async updateStatus(
    @Param('id') id: string,
    @Body('status') status: MarketCaseStatus,
  ) {
    return this.marketService.updateStatus(id, status);
  }
}
