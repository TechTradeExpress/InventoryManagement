import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/database/prisma.service';
import { IServiceActionRecordRepository } from '../../domain/repositories/service-action-record.repository';
import { ServiceActionRecord } from '../../domain/entities/service-action-record.entity';

@Injectable()
export class PrismaServiceActionRecordRepository implements IServiceActionRecordRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(_id: string): Promise<ServiceActionRecord | null> {
    throw new Error('Not implemented');
  }

  async findByItemId(_inventoryItemId: string): Promise<ServiceActionRecord[]> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<ServiceActionRecord, 'id' | 'createdAt' | 'updatedAt'>): Promise<ServiceActionRecord> {
    throw new Error('Not implemented');
  }

  async update(_id: string, _data: Partial<Omit<ServiceActionRecord, 'id' | 'createdAt' | 'updatedAt'>>): Promise<ServiceActionRecord> {
    throw new Error('Not implemented');
  }
}
