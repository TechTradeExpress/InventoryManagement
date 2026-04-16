import { IntakeRecord } from '../entities/intake-record.entity';

export interface IIntakeRecordRepository {
  findById(id: string): Promise<IntakeRecord | null>;
  findByItemId(inventoryItemId: string): Promise<IntakeRecord | null>;
  findByLotId(sourceLotId: string): Promise<IntakeRecord[]>;
  create(data: Omit<IntakeRecord, 'id' | 'createdAt'>): Promise<IntakeRecord>;
}

export const INTAKE_RECORD_REPOSITORY = Symbol('IIntakeRecordRepository');
