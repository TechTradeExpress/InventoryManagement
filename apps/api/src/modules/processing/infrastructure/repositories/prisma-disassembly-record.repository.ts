import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/database/prisma.service';
import { IDisassemblyRecordRepository } from '../../domain/repositories/disassembly-record.repository';
import { DisassemblyRecord } from '../../domain/entities/disassembly-record.entity';
import { DisassemblyOutput } from '../../domain/entities/disassembly-output.entity';

@Injectable()
export class PrismaDisassemblyRecordRepository implements IDisassemblyRecordRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(_id: string): Promise<DisassemblyRecord | null> {
    throw new Error('Not implemented');
  }

  async findByItemId(_inventoryItemId: string): Promise<DisassemblyRecord[]> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<DisassemblyRecord, 'id' | 'createdAt' | 'updatedAt'>): Promise<DisassemblyRecord> {
    throw new Error('Not implemented');
  }

  async update(_id: string, _data: Partial<Omit<DisassemblyRecord, 'id' | 'createdAt' | 'updatedAt'>>): Promise<DisassemblyRecord> {
    throw new Error('Not implemented');
  }

  async findOutputsByRecordId(_disassemblyRecordId: string): Promise<DisassemblyOutput[]> {
    throw new Error('Not implemented');
  }

  async createOutput(_data: Omit<DisassemblyOutput, 'id' | 'createdAt'>): Promise<DisassemblyOutput> {
    throw new Error('Not implemented');
  }
}
