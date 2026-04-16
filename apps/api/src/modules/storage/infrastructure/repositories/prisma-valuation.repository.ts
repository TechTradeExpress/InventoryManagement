import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/database/prisma.service';
import { IValuationRepository } from '../../domain/repositories/valuation.repository';
import { Valuation } from '../../domain/entities/valuation.entity';

@Injectable()
export class PrismaValuationRepository implements IValuationRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(_id: string): Promise<Valuation | null> {
    throw new Error('Not implemented');
  }

  async findLatestByItemId(_inventoryItemId: string): Promise<Valuation | null> {
    throw new Error('Not implemented');
  }

  async findAllByItemId(_inventoryItemId: string): Promise<Valuation[]> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<Valuation, 'id' | 'createdAt'>): Promise<Valuation> {
    throw new Error('Not implemented');
  }
}
