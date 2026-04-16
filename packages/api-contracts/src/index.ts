/**
 * @inventory/api-contracts
 *
 * Shared TypeScript types for API request/response contracts.
 * These can be used by both the backend (api) and frontend (admin-web)
 * to ensure type-safe API communication.
 */

// ---------------------------------------------------------------------------
// Common
// ---------------------------------------------------------------------------

export interface ApiResponse<T> {
  data: T;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiCollectionResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface ApiError {
  statusCode: number;
  error: string;
  message: string | string[];
  requestId?: string;
  timestamp: string;
  path: string;
}

// ---------------------------------------------------------------------------
// Inventory
// ---------------------------------------------------------------------------

export type InventoryStatus =
  | 'RECEIVED'
  | 'PROCESSING'
  | 'AVAILABLE'
  | 'RESERVED'
  | 'SOLD'
  | 'SCRAPPED'
  | 'DISMANTLED';

export type ItemCondition =
  | 'UNKNOWN'
  | 'NEW'
  | 'LIKE_NEW'
  | 'GOOD'
  | 'FAIR'
  | 'POOR'
  | 'FOR_PARTS';

export interface InventoryItemDto {
  id: string;
  internalCode: string;
  productVariantId: string | null;
  status: InventoryStatus;
  condition: ItemCondition;
  description: string | null;
  notes: string | null;
  purchasePrice: string | null;
  sellingPrice: string | null;
  currency: string;
  storageLocationId: string | null;
  createdAt: string;
  updatedAt: string;
}

// ---------------------------------------------------------------------------
// Catalog
// ---------------------------------------------------------------------------

export interface CategoryDto {
  id: string;
  name: string;
  slug: string;
  parentId: string | null;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BrandDto {
  id: string;
  name: string;
  slug: string;
  isActive: boolean;
  createdAt: string;
}

export interface ProductVariantDto {
  id: string;
  name: string;
  sku: string;
  productFamilyId: string;
  attributes: Record<string, unknown>;
  isActive: boolean;
  createdAt: string;
}

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: UserPublicDto;
}

export interface UserPublicDto {
  id: string;
  email: string;
  name: string;
  isActive: boolean;
  createdAt: string;
}
