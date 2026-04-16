import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/database/prisma.service';
import { ITestRecordRepository } from '../../domain/repositories/test-record.repository';
import { TestRecord } from '../../domain/entities/test-record.entity';

@Injectable()
export class PrismaTestRecordRepository implements ITestRecordRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(_id: string): Promise<TestRecord | null> {
    throw new Error('Not implemented');
  }

  async findByItemId(_inventoryItemId: string): Promise<TestRecord[]> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<TestRecord, 'id' | 'createdAt' | 'updatedAt'>): Promise<TestRecord> {
    throw new Error('Not implemented');
  }

  async update(_id: string, _data: Partial<Omit<TestRecord, 'id' | 'createdAt' | 'updatedAt'>>): Promise<TestRecord> {
    throw new Error('Not implemented');
  }
}
