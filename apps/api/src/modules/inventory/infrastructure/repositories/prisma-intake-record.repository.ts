import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/database/prisma.service';
import { IIntakeRecordRepository } from '../../domain/repositories/intake-record.repository';
import { IntakeRecord } from '../../domain/entities/intake-record.entity';

@Injectable()
export class PrismaIntakeRecordRepository implements IIntakeRecordRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(_id: string): Promise<IntakeRecord | null> {
    throw new Error('Not implemented');
  }

  async findByItemId(_inventoryItemId: string): Promise<IntakeRecord | null> {
    throw new Error('Not implemented');
  }

  async findByLotId(_sourceLotId: string): Promise<IntakeRecord[]> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<IntakeRecord, 'id' | 'createdAt'>): Promise<IntakeRecord> {
    throw new Error('Not implemented');
  }
}
