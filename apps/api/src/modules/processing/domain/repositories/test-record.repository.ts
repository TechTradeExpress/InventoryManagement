import { TestRecord } from '../entities/test-record.entity';

export interface ITestRecordRepository {
  findById(id: string): Promise<TestRecord | null>;
  findByItemId(inventoryItemId: string): Promise<TestRecord[]>;
  create(data: Omit<TestRecord, 'id' | 'createdAt' | 'updatedAt'>): Promise<TestRecord>;
  update(id: string, data: Partial<Omit<TestRecord, 'id' | 'createdAt' | 'updatedAt'>>): Promise<TestRecord>;
}

export const TEST_RECORD_REPOSITORY = Symbol('ITestRecordRepository');
