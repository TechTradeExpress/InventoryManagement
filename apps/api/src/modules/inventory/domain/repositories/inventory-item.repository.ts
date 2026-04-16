import { InventoryItem } from '../entities/inventory-item.entity';

export interface FindInventoryItemsOptions {
  lifecycleStatusCode?: string | string[];
  saleStatusCode?: string;
  categoryId?: string;
  productFamilyId?: string;
  productVariantId?: string;
  itemType?: string;
  currentLocationId?: string;
  isActive?: boolean;
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDir?: 'asc' | 'desc';
}

export interface IInventoryItemRepository {
  findById(id: string): Promise<InventoryItem | null>;
  findByInternalCode(code: string): Promise<InventoryItem | null>;
  findAll(options?: FindInventoryItemsOptions): Promise<{ items: InventoryItem[]; total: number }>;
  create(data: Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<InventoryItem>;
  update(
    id: string,
    data: Partial<Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'>>,
  ): Promise<InventoryItem>;
  delete(id: string): Promise<void>;
  generateNextInternalCode(): Promise<string>;
}

export const INVENTORY_ITEM_REPOSITORY = Symbol('IInventoryItemRepository');
