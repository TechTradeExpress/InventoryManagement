# Module Dependency Rules

## Allowed Dependencies

```
catalog ◄── inventory ◄── processing
                  ◄── storage
media            (independent — polymorphic ownerType/ownerId)
identity         (cross-cutting, no business logic)
audit            (cross-cutting, write-only from other modules)
```

| Module | May depend on | May not depend on |
|---|---|---|
| `catalog` | (none) | inventory, processing, storage, media |
| `inventory` | catalog (attribute definitions, GetEffectiveAttributes) | processing, storage (owns its own FK) |
| `processing` | inventory (via exported use cases) | catalog, storage, media |
| `storage` | inventory (via exported use cases) | catalog, processing, media |
| `media` | (none — uses ownerType/ownerId strings) | any domain module |
| `identity` | (none) | any domain module |
| `audit` | (none) | any domain module |

## Table Ownership

| Module | Tables owned |
|---|---|
| `catalog` | categories, brands, product_families, product_variants, attribute_definitions, attribute_options, product_family_attribute_values, product_variant_attribute_values |
| `inventory` | inventory_items, source_lots, intake_records, inventory_item_observed_attribute_values |
| `processing` | inspection_records, test_records, issue_records, service_action_records, disassembly_records, disassembly_outputs, composition_relations |
| `storage` | locations, location_assignments, lifecycle_status_definitions, sale_status_definitions, status_change_events, reservations, valuations |
| `media` | media_assets, media_attachments |
| `identity` | users, roles, permissions, user_roles, role_permissions, api_clients, api_client_roles, user_sessions |
| `audit` | audit_events |

## Rules

### 1. No direct table access across modules

A module must not query another module's tables directly through Prisma. If module A needs data from module B, it must call module B's exported use cases.

```typescript
// BAD — processing module accessing inventory table directly
const item = await this.prisma.inventoryItem.findUnique(...);

// GOOD — processing module uses inventory's exported use case
const item = await this.getInventoryItemUseCase.execute(id);
```

### 2. No shared "utility" repositories

There is no `SharedRepository` or `CoreService` that aggregates cross-module data. If you find yourself wanting one, the module boundary is wrong.

### 3. Identity and Audit are cross-cutting but not owners

`identity` and `audit` provide infrastructure that all modules use (authentication, event recording), but they do not own business logic and do not orchestrate workflows in other modules.

### 4. Media uses polymorphic associations

The `media` module references entities via `ownerType` + `ownerId` strings instead of foreign keys. This keeps it decoupled from all other modules. Referential integrity is application-enforced.

### 5. Events as the mechanism for decoupling (future)

When modules need to react to events in other modules (e.g. audit recording when inventory status changes), use an event bus (NestJS `EventEmitter2`). Emit from the source module, handle in the listening module. Never call the listening module's methods directly from the source.

### 6. Actor fields are not FKs

`*ActorType` / `*ActorId` fields on entities are denormalized strings, not foreign keys. No module should JOIN on these fields to resolve actor details at query time.

## Detecting Violations

Run the dependency checks (TODO: add `dependency-cruiser` rules):

```bash
pnpm exec depcruise --config .dependency-cruiser.js src
```
