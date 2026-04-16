/**
 * InventoryItem — the central operational aggregate.
 *
 * Represents a single physical item in inventory.
 * Status is tracked via two independent string-code tracks:
 *   - lifecycleStatusCode: operational/physical state
 *   - saleStatusCode: commercial state
 *
 * Catalog path: Category → ProductFamily → ProductVariant → InventoryItem
 * An item may exist with category only, category+family, or category+family+variant.
 */

export interface InventoryItem {
  id: string;
  internalCode: string;
  itemType: string; // "unit" | "part" | "kit" | "consumable" etc.
  categoryId: string;
  productFamilyId: string | null;
  productVariantId: string | null;
  displayName: string | null;
  serialNumber: string | null;
  secondarySerialNumber: string | null;
  partNumberObserved: string | null;
  barcode: string | null;
  qrCode: string | null;
  conditionVisual: string | null;
  conditionTechnical: string | null;
  completenessStatus: string | null;
  lifecycleStatusCode: string;
  saleStatusCode: string;
  ownershipStatus: string | null;
  currentLocationId: string | null;
  sourceLotId: string | null;
  acquisitionCostAllocated: string | null; // Decimal as string
  currency: string;
  isActive: boolean;
  isDeletedSoft: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdByActorType: string | null;
  createdByActorId: string | null;
  updatedByActorType: string | null;
  updatedByActorId: string | null;
}

/* legacy status bridge removed from normal execution path.
// Legacy status types — kept for backward compatibility during transition.
// The Prisma schema no longer has these enums; they are TypeScript-only now.
// Use lifecycleStatusCode string field on InventoryItem for new code.
// =============================================================================

/** @deprecated Use lifecycleStatusCode string field instead */
export enum InventoryStatus {
  RECEIVED = 'received',
  PROCESSING = 'processing',
  AVAILABLE = 'available',
  RESERVED = 'reserved',
  SOLD = 'sold',
  SCRAPPED = 'scrapped',
  DISMANTLED = 'dismantled',
}

/** @deprecated No longer a Prisma enum — use conditionVisual/conditionTechnical strings */
export enum ItemCondition {
  UNKNOWN = 'unknown',
  NEW = 'new',
  LIKE_NEW = 'like_new',
  GOOD = 'good',
  FAIR = 'fair',
  POOR = 'poor',
  FOR_PARTS = 'for_parts',
}

const STATUS_TRANSITIONS: Record<InventoryStatus, InventoryStatus[]> = {
  [InventoryStatus.RECEIVED]: [InventoryStatus.PROCESSING, InventoryStatus.SCRAPPED],
  [InventoryStatus.PROCESSING]: [
    InventoryStatus.AVAILABLE,
    InventoryStatus.SCRAPPED,
    InventoryStatus.DISMANTLED,
  ],
  [InventoryStatus.AVAILABLE]: [
    InventoryStatus.RESERVED,
    InventoryStatus.SOLD,
    InventoryStatus.PROCESSING,
    InventoryStatus.SCRAPPED,
  ],
  [InventoryStatus.RESERVED]: [InventoryStatus.AVAILABLE, InventoryStatus.SOLD],
  [InventoryStatus.SOLD]: [],
  [InventoryStatus.SCRAPPED]: [],
  [InventoryStatus.DISMANTLED]: [],
};

/** @deprecated Lifecycle transitions are now string-code based via LifecycleStatusDefinition */
export function canTransition(from: InventoryStatus, to: InventoryStatus): boolean {
  return STATUS_TRANSITIONS[from]?.includes(to) ?? false;
}
