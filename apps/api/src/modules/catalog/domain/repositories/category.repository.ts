import { Category } from '../entities/catalog.entities';

export interface FindCategoriesOptions {
  parentId?: string | null;
  isActive?: boolean;
  search?: string;
  page?: number;
  limit?: number;
}

export interface ICategoryRepository {
  findById(id: string): Promise<Category | null>;
  findBySlug(slug: string): Promise<Category | null>;
  findAll(options?: FindCategoriesOptions): Promise<{ items: Category[]; total: number }>;
  create(data: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>): Promise<Category>;
  update(id: string, data: Partial<Omit<Category, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Category>;
  delete(id: string): Promise<void>;
}

export const CATEGORY_REPOSITORY = Symbol('ICategoryRepository');
