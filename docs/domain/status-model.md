# InventoryItem Status Model

Each `InventoryItem` carries **two independent status tracks**. They are stored as plain string codes and can be changed independently.

---

## Track 1: lifecycleStatusCode (physical lifecycle)

Tracks the physical state of the item in the warehouse.

| Code | Description |
|---|---|
| `received` | Item just arrived — not yet processed |
| `processing` | Under inspection, testing, repair, or cleaning |
| `available` | Ready for sale or deployment |
| `sold` | Transferred out (terminal) |
| `scrapped` | Disposed of — too damaged or not worth repairing (terminal) |
| `dismantled` | Broken down into component parts (terminal) |

### Lifecycle Transition Diagram

```
            ┌───────────────────────────────────┐
            │                                   │
received ───┼──► processing ──► available ──────┼──► sold ●
    │       │         │              │           │
    │       └─────────┴──────────────┴───────────┤
    │                                            │
    └────────────────────────────────────────────┴──► scrapped ●
                                                 │
                                      dismantled ●┘
```

### Allowed Lifecycle Transitions

| From | To (allowed) |
|---|---|
| received | processing, scrapped |
| processing | available, scrapped, dismantled |
| available | sold, processing, scrapped |
| sold | — (terminal) |
| scrapped | — (terminal) |
| dismantled | — (terminal) |

Transition enforcement is in `canTransition()` (`inventory-item.entity.ts`). The `InventoryStatus` TypeScript enum is kept for backward compatibility — its values are lowercase strings matching the status codes.

---

## Track 2: saleStatusCode (commercial availability)

Tracks the item's commercial state, orthogonal to physical lifecycle.

| Code | Description |
|---|---|
| `not_for_sale` | Item is not being offered (default for newly received items) |
| `for_sale` | Actively listed / available to sell |
| `reserved` | Held for a specific customer (Reservation record exists) |
| `sold` | Sale has completed |

### Typical Sale Track Flow

```
not_for_sale ──► for_sale ──► reserved ──► sold ●
                    │              │
                    └──────────────┘  (reservation released)
```

The sale track is changed via:
- `POST /storage/items/:itemId/sale-status` (storage module)
- Automatically when a Reservation is created/released (future automation)

---

## StatusChangeEvent

Every change to either track is recorded as a `StatusChangeEvent`:

```
StatusChangeEvent {
  inventoryItemId   FK
  statusTrack       'lifecycle' | 'sale'
  fromCode          String (nullable — null on first assignment)
  toCode            String
  changedByActorType / changedByActorId
  reason            String (nullable)
  metadata          JSON (nullable)
  changedAt         DateTime
}
```

This is the authoritative history log for status changes. Unlike AuditEvent (which covers all entity mutations), StatusChangeEvent is domain-specific and optimized for timeline queries.

---

## LifecycleStatusDefinition / SaleStatusDefinition

Database tables that define valid status codes for each track. Allows runtime addition of new codes without code changes.

`LifecycleStatusDefinition` has an extra `isTerminal` flag. When `isTerminal=true`, no further lifecycle transitions are allowed from that code.

Query via:
- `GET /storage/status-definitions/lifecycle`
- `GET /storage/status-definitions/sale`

---

## Why Two Tracks?

- A `sold` item (lifecycle=sold) may have been in `reserved` state (sale=reserved) before transfer. These are different facts.
- An item can be `available` (lifecycle=available) but `not_for_sale` (sale=not_for_sale) while awaiting pricing.
- The `reserved` lifecycle concept is eliminated — reservation is a sale concept, not a physical one.

Keeping them separate prevents status enums that are mixtures of physical and commercial concerns, and allows each track to have its own transition rules, event history, and definitions table.
