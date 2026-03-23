import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSprintDto } from './dto/create-sprint.dto';

@Injectable()
export class SprintsService {
  constructor(private prisma: PrismaService) {}

  async create(createDto: CreateSprintDto) {
    const { 
      marketCaseId, 
      title, 
      description, 
      startDate, 
      endDate, 
      status 
    } = createDto;

    return this.prisma.targetSprint.create({
      data: {
        marketCaseId,
        title,
        description,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        status: status ?? 'PLANNING',
      },
    });
  }

  async addTask(sprintId: string, taskData: any) {
    return this.prisma.sprintTask.create({
      data: {
        sprintId,
        ...taskData,
      },
    });
  }

  async findByMarketCase(marketCaseId: string) {
    return this.prisma.targetSprint.findMany({
      where: { marketCaseId },
      include: { tasks: true },
    });
  }

  async findOne(id: string) {
    const sprint = await this.prisma.targetSprint.findUnique({
      where: { id },
      include: { tasks: true },
    });
    if (!sprint) {
      throw new NotFoundException(`Sprint with ID ${id} not found`);
    }
    return sprint;
  }
}
