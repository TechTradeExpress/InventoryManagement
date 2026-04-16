import { Valuation } from '../entities/valuation.entity';

export interface IValuationRepository {
  findById(id: string): Promise<Valuation | null>;
  findLatestByItemId(inventoryItemId: string): Promise<Valuation | null>;
  findAllByItemId(inventoryItemId: string): Promise<Valuation[]>;
  create(data: Omit<Valuation, 'id' | 'createdAt'>): Promise<Valuation>;
}

export const VALUATION_REPOSITORY = Symbol('IValuationRepository');
