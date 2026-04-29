import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class ServiceService {
  constructor(private prisma: PrismaService) {}

  async getAllServices() {
    return this.prisma.service.findMany({
      orderBy: { id: 'asc' },
    });
  }
}