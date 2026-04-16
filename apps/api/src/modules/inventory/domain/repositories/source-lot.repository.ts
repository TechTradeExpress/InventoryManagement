import { SourceLot } from '../entities/source-lot.entity';

export interface FindSourceLotsOptions {
  sourceType?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface ISourceLotRepository {
  findById(id: string): Promise<SourceLot | null>;
  findAll(options?: FindSourceLotsOptions): Promise<{ items: SourceLot[]; total: number }>;
  create(data: Omit<SourceLot, 'id' | 'createdAt' | 'updatedAt'>): Promise<SourceLot>;
  update(id: string, data: Partial<Omit<SourceLot, 'id' | 'createdAt' | 'updatedAt'>>): Promise<SourceLot>;
}

export const SOURCE_LOT_REPOSITORY = Symbol('ISourceLotRepository');
