import { ProductVariant } from '../entities/catalog.entities';

export interface FindVariantsOptions {
  productFamilyId?: string;
  isActive?: boolean;
  search?: string;
  page?: number;
  limit?: number;
}

export interface IProductVariantRepository {
  findById(id: string): Promise<ProductVariant | null>;
  findBySku(sku: string): Promise<ProductVariant | null>;
  findAll(options?: FindVariantsOptions): Promise<{ items: ProductVariant[]; total: number }>;
  create(data: Omit<ProductVariant, 'id' | 'createdAt' | 'updatedAt'>): Promise<ProductVariant>;
  update(id: string, data: Partial<Omit<ProductVariant, 'id' | 'createdAt' | 'updatedAt'>>): Promise<ProductVariant>;
  // Note: attributes removed from ProductVariant — use ProductVariantAttributeValue instead
  delete(id: string): Promise<void>;
}

export const PRODUCT_VARIANT_REPOSITORY = Symbol('IProductVariantRepository');
