/**
 * AuditEvent — immutable record of a state-changing action.
 *
 * Audit events are write-once. They are never updated or deleted.
 * The audit module is cross-cutting: any module can emit events,
 * but only the audit module owns the audit_events table.
 *
 * Actor fields (performedByActorType/Id) support actor types:
 *   "user" | "api_client" | "system"
 * These overlap with userId (legacy FK) but are more general.
 */
export interface AuditEvent {
  id: string;
  userId: string | null;          // legacy FK — prefer performedByActorId
  action: string;                 // e.g. "inventory_item.status_changed"
  entityType: string;             // e.g. "inventory_item"
  entityId: string;
  changes: Record<string, unknown> | null;  // { before: ..., after: ... }
  metadata: Record<string, unknown> | null;
  requestId: string | null;
  correlationId: string | null;
  performedByActorType: string | null; // "user" | "api_client" | "system"
  performedByActorId: string | null;
  createdAt: Date;
}

/** Well-known action name constants — use these instead of raw strings */
export const AuditActions = {
  // Inventory
  INVENTORY_ITEM_CREATED: 'inventory_item.created',
  INVENTORY_ITEM_LIFECYCLE_STATUS_CHANGED: 'inventory_item.lifecycle_status_changed',
  INVENTORY_ITEM_SALE_STATUS_CHANGED: 'inventory_item.sale_status_changed',
  INVENTORY_ITEM_UPDATED: 'inventory_item.updated',
  INVENTORY_ITEM_DELETED: 'inventory_item.deleted',
  INVENTORY_ITEM_RELOCATED: 'inventory_item.relocated',
  INVENTORY_ITEM_RESERVED: 'inventory_item.reserved',
  INVENTORY_ITEM_RESERVATION_RELEASED: 'inventory_item.reservation_released',
  // Catalog
  CATEGORY_CREATED: 'category.created',
  CATEGORY_UPDATED: 'category.updated',
  CATEGORY_DELETED: 'category.deleted',
  PRODUCT_VARIANT_CREATED: 'product_variant.created',
  // Identity
  USER_LOGGED_IN: 'user.logged_in',
  USER_CREATED: 'user.created',
  USER_ROLE_ASSIGNED: 'user.role_assigned',
  // Media
  MEDIA_ASSET_UPLOADED: 'media_asset.uploaded',
  MEDIA_ATTACHMENT_CREATED: 'media_attachment.created',
} as const;
