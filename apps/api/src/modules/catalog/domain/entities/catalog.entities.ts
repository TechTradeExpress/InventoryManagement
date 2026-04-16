/**
 * Catalog domain entities.
 *
 * These are pure TypeScript interfaces — no ORM, no framework dependencies.
 * Infrastructure (Prisma) maps database records to/from these types.
 */

export interface Category {
  id: string;
  name: string;
  slug: string;
  parentId: string | null;
  sortOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductFamily {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  brandId: string;
  description: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductVariant {
  id: string;
  name: string;
  sku: string;
  productFamilyId: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AttributeDefinition {
  id: string;
  categoryId: string;
  code: string;
  name: string;
  valueType: 'string' | 'integer' | 'decimal' | 'boolean' | 'json' | 'select';
  unit: string | null;
  isFilterable: boolean;
  isRequired: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AttributeOption {
  id: string;
  attributeDefinitionId: string;
  value: string;
  sortOrder: number;
  isActive: boolean;
  createdAt: Date;
}

export interface TypedAttributeValue {
  valueString: string | null;
  valueInteger: number | null;
  valueDecimal: string | null;
  valueBoolean: boolean | null;
  valueJson: Record<string, unknown> | unknown[] | null;
  attributeOptionId: string | null;
}

export interface ProductFamilyAttributeValue {
  id: string;
  productFamilyId: string;
  attributeDefinitionId: string;
  valueString: string | null;
  valueInteger: number | null;
  valueDecimal: string | null;
  valueBoolean: boolean | null;
  valueJson: Record<string, unknown> | unknown[] | null;
  attributeOptionId: string | null;
}

export interface ProductVariantAttributeValue {
  id: string;
  productVariantId: string;
  attributeDefinitionId: string;
  valueString: string | null;
  valueInteger: number | null;
  valueDecimal: string | null;
  valueBoolean: boolean | null;
  valueJson: Record<string, unknown> | unknown[] | null;
  attributeOptionId: string | null;
}

export interface InventoryItemObservedAttributeValue {
  id: string;
  inventoryItemId: string;
  attributeDefinitionId: string;
  valueString: string | null;
  valueInteger: number | null;
  valueDecimal: string | null;
  valueBoolean: boolean | null;
  valueJson: Record<string, unknown> | unknown[] | null;
  attributeOptionId: string | null;
  observedAt: Date;
  observedByActorType: string | null;
  observedByActorId: string | null;
}
