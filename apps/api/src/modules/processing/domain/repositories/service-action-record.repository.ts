import { ServiceActionRecord } from '../entities/service-action-record.entity';

export interface IServiceActionRecordRepository {
  findById(id: string): Promise<ServiceActionRecord | null>;
  findByItemId(inventoryItemId: string): Promise<ServiceActionRecord[]>;
  create(data: Omit<ServiceActionRecord, 'id' | 'createdAt' | 'updatedAt'>): Promise<ServiceActionRecord>;
  update(id: string, data: Partial<Omit<ServiceActionRecord, 'id' | 'createdAt' | 'updatedAt'>>): Promise<ServiceActionRecord>;
}

export const SERVICE_ACTION_RECORD_REPOSITORY = Symbol('IServiceActionRecordRepository');
