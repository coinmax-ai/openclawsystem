import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class HospitalityService {
  constructor(private prisma: PrismaService) {}

  async createRequest(data: any) {
    const { marketCaseId, title, flights, accommodation, transport, catering, training, createdBy } = data;
    
    return this.prisma.hospitalityRequest.create({
      data: {
        marketCaseId,
        title,
        createdBy,
        flights: { create: flights || [] },
        accommodation: { create: accommodation || [] },
        transport: { create: transport || [] },
        catering: { create: catering || [] },
        training: { create: training || [] },
      },
      include: {
        flights: true,
        accommodation: true,
        transport: true,
        catering: true,
        training: true,
      }
    });
  }

  async findByMarket(marketCaseId: string) {
    return this.prisma.hospitalityRequest.findMany({
      where: { marketCaseId },
      include: {
        flights: true,
        accommodation: true,
        transport: true,
        catering: true,
        training: true,
      },
    });
  }

  async findOne(id: string) {
    const request = await this.prisma.hospitalityRequest.findUnique({
      where: { id },
      include: {
        flights: true,
        accommodation: true,
        transport: true,
        catering: true,
        training: true,
      },
    });
    if (!request) {
      throw new NotFoundException(`Hospitality request with ID ${id} not found`);
    }
    return request;
  }
}
