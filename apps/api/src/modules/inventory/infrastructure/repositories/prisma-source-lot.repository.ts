import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/database/prisma.service';
import { ISourceLotRepository, FindSourceLotsOptions } from '../../domain/repositories/source-lot.repository';
import { SourceLot } from '../../domain/entities/source-lot.entity';

@Injectable()
export class PrismaSourceLotRepository implements ISourceLotRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(_id: string): Promise<SourceLot | null> {
    throw new Error('Not implemented');
  }

  async findAll(_options?: FindSourceLotsOptions): Promise<{ items: SourceLot[]; total: number }> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<SourceLot, 'id' | 'createdAt' | 'updatedAt'>): Promise<SourceLot> {
    throw new Error('Not implemented');
  }

  async update(_id: string, _data: Partial<Omit<SourceLot, 'id' | 'createdAt' | 'updatedAt'>>): Promise<SourceLot> {
    throw new Error('Not implemented');
  }
}
