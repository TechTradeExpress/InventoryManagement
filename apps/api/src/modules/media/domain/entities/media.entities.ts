/**
 * Media domain entities.
 *
 * MediaAsset — the actual file stored in object storage.
 * MediaAttachment — links a MediaAsset to any entity (polymorphic).
 *
 * The media module is intentionally independent of other domain modules.
 * Attachments reference entities by (ownerType, ownerId) strings,
 * not by foreign keys, to avoid coupling.
 *
 * Supported ownerType values: "inventory_item" | "product_variant" | "product_family"
 */

export type MediaAssetStatus = 'PENDING' | 'READY' | 'FAILED' | 'DELETED';

export interface MediaAsset {
  id: string;
  filename: string;
  originalFilename: string;
  mimeType: string;
  sizeBytes: number;
  storageKey: string;
  storageBucket: string;
  status: MediaAssetStatus;
  width: number | null;
  height: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export type MediaRole = 'primary' | 'thumbnail' | 'attachment';
export type MediaVisibility = 'public' | 'private';

export interface MediaAttachment {
  id: string;
  mediaAssetId: string;
  ownerType: string; // "inventory_item" | "product_variant" | "product_family"
  ownerId: string;
  role: MediaRole;
  caption: string | null;
  sortOrder: number;
  isPrimary: boolean;
  visibility: MediaVisibility;
  attachedAt: Date;
  attachedByActorType: string | null;
  attachedByActorId: string | null;
}
