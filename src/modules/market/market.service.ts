import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMarketCaseDto } from './dto/create-market-case.dto';
import { MarketCaseStatus } from '@prisma/client';

@Injectable()
export class MarketService {
  constructor(private prisma: PrismaService) {}

  async create(createDto: CreateMarketCaseDto) {
    const { 
      title, 
      countryCode, 
      status, 
      policy, 
      budgetLimit, 
      zeroLeaderId, 
      marketHeadId, 
      logisticsHeadId, 
      csHeadId, 
      createdBy 
    } = createDto;

    return this.prisma.marketCase.create({
      data: {
        title,
        countryCode,
        status: status ?? MarketCaseStatus.DISCOVERED,
        policy: policy ?? {},
        budgetLimit: budgetLimit ?? 0,
        zeroLeaderId,
        marketHeadId,
        logisticsHeadId,
        csHeadId,
        createdBy,
      },
      include: {
        zeroLeader: true,
        marketHead: true,
        logisticsHead: true,
        csHead: true,
      },
    });
  }

  async findAll() {
    return this.prisma.marketCase.findMany({
      include: {
        zeroLeader: true,
        marketHead: true,
        logisticsHead: true,
        csHead: true,
      },
    });
  }

  async findOne(id: string) {
    const marketCase = await this.prisma.marketCase.findUnique({
      where: { id },
      include: {
        zeroLeader: true,
        marketHead: true,
        logisticsHead: true,
        csHead: true,
        sprints: true,
        hospitality: true,
      },
    });
    if (!marketCase) {
      throw new NotFoundException(`Market case with ID ${id} not found`);
    }
    return marketCase;
  }

  async updateStatus(id: string, status: MarketCaseStatus) {
    return this.prisma.marketCase.update({
      where: { id },
      data: { status },
    });
  }
}
