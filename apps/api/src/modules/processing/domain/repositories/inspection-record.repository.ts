import { InspectionRecord } from '../entities/inspection-record.entity';

export interface IInspectionRecordRepository {
  findById(id: string): Promise<InspectionRecord | null>;
  findByItemId(inventoryItemId: string): Promise<InspectionRecord[]>;
  create(data: Omit<InspectionRecord, 'id' | 'createdAt' | 'updatedAt'>): Promise<InspectionRecord>;
  update(id: string, data: Partial<Omit<InspectionRecord, 'id' | 'createdAt' | 'updatedAt'>>): Promise<InspectionRecord>;
}

export const INSPECTION_RECORD_REPOSITORY = Symbol('IInspectionRecordRepository');
