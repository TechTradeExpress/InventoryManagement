import { Brand } from '../entities/catalog.entities';

export interface FindBrandsOptions {
  isActive?: boolean;
  search?: string;
  page?: number;
  limit?: number;
}

export interface IBrandRepository {
  findById(id: string): Promise<Brand | null>;
  findBySlug(slug: string): Promise<Brand | null>;
  findAll(options?: FindBrandsOptions): Promise<{ items: Brand[]; total: number }>;
  create(data: Omit<Brand, 'id' | 'createdAt' | 'updatedAt'>): Promise<Brand>;
  update(id: string, data: Partial<Omit<Brand, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Brand>;
  delete(id: string): Promise<void>;
}

export const BRAND_REPOSITORY = Symbol('IBrandRepository');
