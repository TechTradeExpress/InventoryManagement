import { IssueRecord } from '../entities/issue-record.entity';

export interface FindIssueRecordsOptions {
  inventoryItemId?: string;
  severity?: string;
  status?: string;
  page?: number;
  limit?: number;
}

export interface IIssueRecordRepository {
  findById(id: string): Promise<IssueRecord | null>;
  findByItemId(inventoryItemId: string, options?: Pick<FindIssueRecordsOptions, 'status' | 'severity'>): Promise<IssueRecord[]>;
  findAll(options?: FindIssueRecordsOptions): Promise<{ items: IssueRecord[]; total: number }>;
  create(data: Omit<IssueRecord, 'id' | 'createdAt' | 'updatedAt'>): Promise<IssueRecord>;
  update(id: string, data: Partial<Omit<IssueRecord, 'id' | 'createdAt' | 'updatedAt'>>): Promise<IssueRecord>;
}

export const ISSUE_RECORD_REPOSITORY = Symbol('IIssueRecordRepository');
