import { Location } from '../entities/storage-location.entity';

export interface FindLocationsOptions {
  parentId?: string | null;
  locationType?: string;
  isActive?: boolean;
  search?: string;
  page?: number;
  limit?: number;
}

export interface ILocationRepository {
  findById(id: string): Promise<Location | null>;
  findByCode(code: string): Promise<Location | null>;
  findAll(options?: FindLocationsOptions): Promise<{ items: Location[]; total: number }>;
  create(data: Omit<Location, 'id' | 'createdAt' | 'updatedAt'>): Promise<Location>;
  update(id: string, data: Partial<Omit<Location, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Location>;
  delete(id: string): Promise<void>;
}

export const LOCATION_REPOSITORY = Symbol('ILocationRepository');
