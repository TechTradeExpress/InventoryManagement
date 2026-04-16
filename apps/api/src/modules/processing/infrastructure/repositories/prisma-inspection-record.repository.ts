import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/database/prisma.service';
import { IInspectionRecordRepository } from '../../domain/repositories/inspection-record.repository';
import { InspectionRecord } from '../../domain/entities/inspection-record.entity';

@Injectable()
export class PrismaInspectionRecordRepository implements IInspectionRecordRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(_id: string): Promise<InspectionRecord | null> {
    throw new Error('Not implemented');
  }

  async findByItemId(_inventoryItemId: string): Promise<InspectionRecord[]> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<InspectionRecord, 'id' | 'createdAt' | 'updatedAt'>): Promise<InspectionRecord> {
    throw new Error('Not implemented');
  }

  async update(_id: string, _data: Partial<Omit<InspectionRecord, 'id' | 'createdAt' | 'updatedAt'>>): Promise<InspectionRecord> {
    throw new Error('Not implemented');
  }
}
