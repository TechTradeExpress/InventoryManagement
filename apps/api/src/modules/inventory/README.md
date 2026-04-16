# Inventory Module

The `inventory` module owns the central operational aggregate: **InventoryItem**.

## Responsibility

- Creating and tracking individual physical items
- Managing the item lifecycle through a status workflow
- Recording purchase/selling prices, condition, source information
- Linking items to product variants (catalog) and storage locations

## Status Workflow

```
RECEIVED ──► PROCESSING ──► AVAILABLE ──► RESERVED ──► SOLD (terminal)
    │              │              │
    └──────────────┴──────────────┴──► SCRAPPED (terminal)
                   │
                   └──────────────────► DISMANTLED (terminal)
```

Status transitions are enforced in `domain/entities/inventory-item.entity.ts` via `canTransition()`. The `UpdateItemStatusUseCase` applies this rule before any update.

## Internal Code Format

Items are assigned an auto-generated internal code: `INV-{YEAR}-{SEQ}` (e.g. `INV-2024-00042`).

## API Routes (prefix: `/api/v1/inventory`)

| Method | Path | Description |
|---|---|---|
| GET | `/items` | List items (filterable by status, condition, location) |
| POST | `/items` | Receive a new item (creates with RECEIVED status) |
| GET | `/items/:id` | Get item details |
| POST | `/items/:id/status` | **Business action**: transition status |
| PATCH | `/items/:id` | Update details (description, condition, pricing, location) |

Note: `POST /items/:id/status` is a **dedicated business action** endpoint, not a generic PATCH. This makes the workflow explicit and auditable.

## Inter-Module Dependencies

| Dependency | Direction | How |
|---|---|---|
| catalog | inventory → catalog | Read product variant info via CatalogModule export |
| storage | inventory → storage | Storage location reference (FK only; storage module manages locations) |
| processing | processing → inventory | Processing module reads/updates items via exported use cases |
| audit | — | Audit events emitted after status changes (TODO: event emitter) |
