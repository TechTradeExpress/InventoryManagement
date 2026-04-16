import { DisassemblyRecord } from '../entities/disassembly-record.entity';
import { DisassemblyOutput } from '../entities/disassembly-output.entity';

export interface IDisassemblyRecordRepository {
  findById(id: string): Promise<DisassemblyRecord | null>;
  findByItemId(inventoryItemId: string): Promise<DisassemblyRecord[]>;
  create(data: Omit<DisassemblyRecord, 'id' | 'createdAt' | 'updatedAt'>): Promise<DisassemblyRecord>;
  update(id: string, data: Partial<Omit<DisassemblyRecord, 'id' | 'createdAt' | 'updatedAt'>>): Promise<DisassemblyRecord>;
  findOutputsByRecordId(disassemblyRecordId: string): Promise<DisassemblyOutput[]>;
  createOutput(data: Omit<DisassemblyOutput, 'id' | 'createdAt'>): Promise<DisassemblyOutput>;
}

export const DISASSEMBLY_RECORD_REPOSITORY = Symbol('IDisassemblyRecordRepository');
