import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/database/prisma.service';
import { IIssueRecordRepository, FindIssueRecordsOptions } from '../../domain/repositories/issue-record.repository';
import { IssueRecord } from '../../domain/entities/issue-record.entity';

@Injectable()
export class PrismaIssueRecordRepository implements IIssueRecordRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(_id: string): Promise<IssueRecord | null> {
    throw new Error('Not implemented');
  }

  async findByItemId(_inventoryItemId: string, _options?: Pick<FindIssueRecordsOptions, 'status' | 'severity'>): Promise<IssueRecord[]> {
    throw new Error('Not implemented');
  }

  async findAll(_options?: FindIssueRecordsOptions): Promise<{ items: IssueRecord[]; total: number }> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<IssueRecord, 'id' | 'createdAt' | 'updatedAt'>): Promise<IssueRecord> {
    throw new Error('Not implemented');
  }

  async update(_id: string, _data: Partial<Omit<IssueRecord, 'id' | 'createdAt' | 'updatedAt'>>): Promise<IssueRecord> {
    throw new Error('Not implemented');
  }
}
