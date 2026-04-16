# Domain Entities

## Core Aggregate: InventoryItem

The central operational entity. Represents one physical used item in the warehouse.

```
InventoryItem {
  id                         UUID (PK)
  internalCode               String (unique, auto-generated, e.g. INV-2024-00042)
  itemType                   String (default: 'unit')

  categoryId                 FK → categories (NOT NULL)
  productFamilyId            FK → product_families (nullable)
  productVariantId           FK → product_variants (nullable)

  displayName                String (nullable)
  serialNumber               String (nullable)
  secondarySerialNumber      String (nullable)
  partNumberObserved         String (nullable)
  barcode                    String (nullable)
  qrCode                     String (nullable)

  conditionVisual            String (nullable, e.g. 'good', 'fair')
  conditionTechnical         String (nullable, e.g. 'functional')
  completenessStatus         String (nullable, e.g. 'complete', 'missing_accessories')

  lifecycleStatusCode        String (default: 'received') — lifecycle track
  saleStatusCode             String (default: 'not_for_sale') — sale track

  ownershipStatus            String (nullable, e.g. 'owned', 'consignment')
  currentLocationId          FK → locations (nullable)
  sourceLotId                FK → source_lots (nullable)
  acquisitionCostAllocated   Decimal(10,2) (nullable)
  currency                   String (default: 'PLN')

  isActive                   Boolean (default: true)
  isDeletedSoft              Boolean (default: false)

  createdAt, updatedAt       DateTime
  createdByActorType/Id      String (nullable) — actor model
  updatedByActorType/Id      String (nullable) — actor model
}
```

Two status tracks are kept orthogonal:
- **lifecycleStatusCode**: physical lifecycle of the item (received → sold/scrapped/dismantled)
- **saleStatusCode**: commercial availability (not_for_sale / for_sale / reserved / sold)

---

## Catalog Module

### Category (tree structure)
```
Category { id, name, slug (unique), parentId FK→Category, sortOrder, isActive }
```

### Brand
```
Brand { id, name, slug, isActive }
```

### ProductFamily
```
ProductFamily { id, name, slug, categoryId FK, brandId FK, description, isActive }
```

### ProductVariant
A specific SKU within a family. Attributes are stored in normalized tables, not JSON.
```
ProductVariant { id, name, sku (unique), productFamilyId FK, isActive }
```

### AttributeDefinition
Defines a typed attribute (e.g. "RAM (GB)", valueType=number).
```
AttributeDefinition { id, code (unique), name, valueType (text|number|boolean|select), unit?, isFilterable, isRequired }
```

### AttributeOption
Allowed values for `select`-type attributes.
```
AttributeOption { id, attributeDefinitionId FK, value, sortOrder, isActive }
```

### ProductFamilyAttributeValue / ProductVariantAttributeValue
Catalog-level attribute values. Variant values override family values (effective attribute merge).
```
ProductFamilyAttributeValue { id, productFamilyId FK, attributeDefinitionId FK, value }
  @@unique([productFamilyId, attributeDefinitionId])

ProductVariantAttributeValue { id, productVariantId FK, attributeDefinitionId FK, value }
  @@unique([productVariantId, attributeDefinitionId])
```

### InventoryItemObservedAttributeValue
Physical/observed attribute values recorded during inspection (e.g. actual serial number, measured RAM).
```
InventoryItemObservedAttributeValue {
  id, inventoryItemId FK, attributeDefinitionId FK, value, observedAt,
  observedByActorType?, observedByActorId?
}
```

---

## Inventory Module

### SourceLot
Represents a batch acquisition (purchase, donation, dismantling output).
```
SourceLot {
  id, sourceType, referenceNumber?, supplierName?, description?,
  acquisitionDate, totalCost?, currency, notes?,
  createdByActorType?, createdByActorId?
}
```

### IntakeRecord
Links one InventoryItem to its SourceLot (one-to-one on inventoryItemId).
```
IntakeRecord { id, sourceLotId FK, inventoryItemId FK @unique, intakeDate, notes? }
```

---

## Processing Module

Seven domain-specific records replace the old single `processing_records` table.

### InspectionRecord
```
InspectionRecord { id, inventoryItemId FK, grade?, notes?, result JSON?, performedAt?, performedByActorType?, performedByActorId? }
```

### TestRecord
```
TestRecord { id, inventoryItemId FK, testType, passed?, details JSON?, performedAt?, performedByActorType?, performedByActorId? }
```

### IssueRecord
```
IssueRecord { id, inventoryItemId FK, severity (low|medium|high|critical), description, status (default: open), resolution?, createdByActorType?, createdByActorId? }
```

### ServiceActionRecord
```
ServiceActionRecord { id, inventoryItemId FK, actionType, description, outcome?, cost?, currency?, performedAt?, performedByActorType?, performedByActorId? }
```

### DisassemblyRecord
```
DisassemblyRecord { id, inventoryItemId FK @relation("DisassemblySource"), notes?, performedAt?, performedByActorType?, performedByActorId? }
```

### DisassemblyOutput
Links a DisassemblyRecord to the component InventoryItems it produced.
```
DisassemblyOutput { id, disassemblyRecordId FK, outputInventoryItemId FK @relation("DisassemblyProduct"), quantity, notes? }
```

### CompositionRelation
Tracks parent/child relationships between inventory items (e.g. system unit composed of components).
```
CompositionRelation { id, parentItemId FK @relation("CompositionParent"), childItemId FK @relation("CompositionChild"), relationType (default: component), notes? }
  @@unique([parentItemId, childItemId])
```

---

## Storage Module

Seven models replace the old single `storage_locations` table.

### Location (tree structure)
```
Location { id, code (unique), name, description?, parentId FK→Location, locationType (zone|area|shelf|bin|room), isActive }
```

### LocationAssignment
Tracks current and historical placement of an item in a location.
```
LocationAssignment {
  id, inventoryItemId FK, locationId FK,
  assignedAt, assignedByActorType?, assignedByActorId?,
  releasedAt?, releasedByActorType?, releasedByActorId?,
  isCurrentAssignment (default: true), notes?
}
indexes: (inventoryItemId, isCurrentAssignment), (locationId, isCurrentAssignment)
```

### LifecycleStatusDefinition / SaleStatusDefinition
Configurable lookup tables for status codes. Each has `code (unique)`, `name`, `description?`, `isActive`, `sortOrder`.
`LifecycleStatusDefinition` also has `isTerminal` to flag codes from which no transitions are allowed.

### StatusChangeEvent
Immutable record of every status change on either track.
```
StatusChangeEvent {
  id, inventoryItemId FK, statusTrack (lifecycle|sale),
  fromCode?, toCode, changedByActorType?, changedByActorId?,
  reason?, metadata JSON?, changedAt, createdAt
}
```

### Reservation
```
Reservation {
  id, inventoryItemId FK @unique, reservedForContact?, reservedByActorType?, reservedByActorId?,
  reservedAt, expiresAt?, releasedAt?, notes?, isActive (default: true)
}
```

### Valuation
```
Valuation {
  id, inventoryItemId FK, valuationMethod, amount Decimal(10,2), currency,
  valuedAt, valuedByActorType?, valuedByActorId?, notes?, isLatest (default: false)
}
```

---

## Media Module

### MediaAsset
```
MediaAsset {
  id, filename, originalFilename, mimeType, sizeBytes,
  storageKey (unique), storageBucket, status (PENDING|READY|FAILED|DELETED),
  width?, height?, uploadedByUserId?, createdAt
}
```

### MediaAttachment (polymorphic)
Links a MediaAsset to any owner entity without FK coupling.
```
MediaAttachment {
  id, mediaAssetId FK,
  ownerType String (e.g. "inventory_item", "product_variant"),
  ownerId String (UUID of the target entity),
  role, caption?, sortOrder, isPrimary (default: false),
  visibility (public|private, default: private),
  attachedAt, attachedByActorType?, attachedByActorId?
}
@@index([ownerType, ownerId])
```

---

## Identity Module

### User / Role / Permission
```
User          { id, email, passwordHash, name, isActive }
Role          { id, name, description }
Permission    { id, name, module, action }
UserRole      { userId FK, roleId FK } @@id([userId, roleId])
RolePermission { roleId FK, permissionId FK }
```

### ApiClient
```
ApiClient { id, name, keyHash, userId FK (nullable), isActive, lastUsedAt? }
```

### ApiClientRole (new)
```
ApiClientRole { apiClientId FK, roleId FK } @@id([apiClientId, roleId])
```

### UserSession (new)
```
UserSession {
  id, userId FK, tokenHash (unique), deviceInfo?, ipAddress?,
  expiresAt, createdAt, lastUsedAt?, isRevoked (default: false)
}
```

---

## Audit Module

### AuditEvent (immutable)
```
AuditEvent {
  id UUID
  userId            UUID (nullable FK → User — legacy field)
  performedByActorType  String (nullable — actor model)
  performedByActorId    String (nullable)
  action            String (e.g. "inventory_item.lifecycle_status_changed")
  entityType        String
  entityId          String
  changes           JSON (before/after diff)
  metadata          JSON (additional context)
  requestId         String (for request tracing)
  correlationId     String (nullable — groups related events)
  createdAt         DateTime (only field — immutable)
}
```

No `ipAddress` — actor identity is tracked via `performedByActorType/Id` pairs.

---

## Actor Model

All mutation operations record the actor performing the change as a pair of string fields:

```
*ActorType  String  — "user" | "api_client" | "system"
*ActorId    String  — UUID of the actor
```

These are denormalized (no FK enforcement). This allows:
- System-initiated changes (e.g. automated status transitions) without a user FK
- API client actions without a user account
- Simplified audit trail that doesn't fail when users are deleted
