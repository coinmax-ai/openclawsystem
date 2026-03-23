import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { SprintsService } from './sprints.service';
import { CreateSprintDto } from './dto/create-sprint.dto';

@Controller('sprints')
export class SprintsController {
  constructor(private readonly sprintsService: SprintsService) {}

  @Post()
  async create(@Body() createDto: CreateSprintDto) {
    return this.sprintsService.create(createDto);
  }

  @Post(':id/tasks')
  async addTask(@Param('id') id: string, @Body() body: any) {
    return this.sprintsService.addTask(id, body);
  }

  @Get()
  async findByMarket(@Query('marketCaseId') marketCaseId: string) {
    return this.sprintsService.findByMarketCase(marketCaseId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.sprintsService.findOne(id);
  }
}
