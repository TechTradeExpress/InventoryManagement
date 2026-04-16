# ADR-004: Polymorphic Media Attachments

**Status:** Accepted  
**Date:** 2024-01-01

## Context

Multiple entities can have media attached (photos): `InventoryItem`, `ProductVariant`, `ProductFamily`. We need to decide how to model this relationship.

## Options Considered

1. **Dedicated FK columns** — `MediaAttachment` has separate nullable FKs for each entity type (`inventoryItemId`, `productVariantId`, `productFamilyId`, ...)
2. **Polymorphic association** — `entityType` + `entityId` string pair
3. **Separate attachment tables** per entity (`InventoryItemMedia`, `ProductVariantMedia`, ...)

## Decision

**Polymorphic association (`entityType` + `entityId`).**

## Rationale

| Factor | Dedicated FKs | Polymorphic | Separate tables |
|---|---|---|---|
| DB referential integrity | Strong | Weak (app-enforced) | Strong |
| Adding new entity types | Schema migration needed | No migration needed | New table per type |
| Media module independence | Low (coupled to each entity) | High (decoupled) | Low (table per entity) |
| Query simplicity | Simple per-type queries | Slightly more complex | Complex (union needed) |

The media module must remain **independent** of other domain modules (per dependency rules). Adding database-level FKs to `InventoryItem`, `ProductVariant`, etc. would create hard coupling between the media module's schema and other modules.

The trade-off is that the database cannot enforce referential integrity for the polymorphic columns — this must be enforced at the application level (validate that entityId exists in the appropriate table before creating an attachment).

## Implementation

```sql
-- media_attachments table
entity_type  VARCHAR NOT NULL  -- e.g. "inventory_item"
entity_id    UUID NOT NULL     -- ID of the target entity
```

An index on `(entity_type, entity_id)` makes lookups by entity efficient.

## Consequences

- The media module has no imports from other domain modules
- Application must validate that `entityId` exists in the correct table when creating an attachment
- `GET /media/attachments?entityType=inventory_item&entityId=uuid` returns all media for an item
- If an entity is deleted, its attachments become orphaned — a cleanup job should be scheduled
