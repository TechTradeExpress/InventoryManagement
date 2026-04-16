# API Architecture

## Base URL and Versioning

```
http://localhost:3000/api/v1/
```

All v1 routes are prefixed with `/api/v1`. When breaking changes are needed, a new version `/api/v2` is introduced while `/api/v1` remains available during the transition period.

## Request / Response Conventions

### Success — Single Resource

```json
{ "data": { "id": "...", ... } }
```

### Success — Collection

```json
{
  "data": [ { "id": "...", ... }, ... ],
  "meta": {
    "total": 150,
    "page": 1,
    "limit": 20,
    "totalPages": 8
  }
}
```

### Error

```json
{
  "statusCode": 400,
  "error": "Bad Request",
  "message": "Slug must be lowercase alphanumeric with hyphens",
  "requestId": "550e8400-e29b-41d4-a716-446655440000",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "path": "/api/v1/catalog/categories"
}
```

## Pagination and Filtering

```
GET /inventory/items?page=2&limit=20&lifecycleStatusCode=available&categoryId=uuid&sortBy=createdAt&sortDir=desc
```

All collection endpoints support:
- `page` — 1-based page number (default: 1)
- `limit` — items per page (default: 20, max: 100)
- `sortBy` — field name
- `sortDir` — `asc` | `desc`
- Entity-specific filters documented per endpoint

## Business Action Endpoints

Workflow transitions are **dedicated POST endpoints**, not generic PATCH.

```http
# Transition lifecycle status
POST /api/v1/inventory/items/:id/lifecycle-status
{ "newStatusCode": "processing", "reason": "Starting inspection" }

# Change sale status
POST /api/v1/storage/items/:itemId/sale-status
{ "newStatusCode": "for_sale" }

# Relocate item
POST /api/v1/storage/items/:itemId/relocate
{ "locationId": "uuid", "notes": "Moved to shelf B" }

# Reserve item
POST /api/v1/storage/items/:itemId/reserve
{ "reservedForContact": "Jan Kowalski", "expiresAt": "2026-05-01T00:00:00Z" }
```

This makes business workflows explicit, auditable, and independently testable.

## Authentication

All endpoints except `GET /health` and `POST /auth/login` require a Bearer JWT:

```
Authorization: Bearer <access_token>
```

API clients may use an API key header:
```
X-API-Key: <api_key>
```

## Request ID

Every request receives a unique `X-Request-ID` in the response. Clients can send their own in the request — the server uses it if provided.

## HTTP Status Codes

| Situation | Code |
|---|---|
| Success (read) | 200 |
| Created | 201 |
| Success (no body) | 204 |
| Validation error | 400 |
| Unauthenticated | 401 |
| Unauthorized (forbidden) | 403 |
| Not found | 404 |
| Conflict (duplicate) | 409 |
| Not yet implemented | 501 |
| Server error | 500 |

## Route Map

| Prefix | Module | Notes |
|---|---|---|
| `/auth` | identity | Login, refresh, logout |
| `/catalog/categories` | catalog | CRUD, tree structure |
| `/catalog/brands` | catalog | Stub |
| `/catalog/product-families` | catalog | Stub |
| `/catalog/product-variants` | catalog | Stub |
| `/catalog/attributes` | catalog | Attribute definitions CRUD (stub) |
| `/inventory/items` | inventory | List, create, get, patch |
| `/inventory/items/:id/lifecycle-status` | inventory | POST — lifecycle transition |
| `/inventory/items/:id/sale-status` | inventory | POST — sale status change (stub) |
| `/inventory/items/:id/timeline` | inventory | GET — status change timeline (stub) |
| `/inventory/items/:id/attributes` | inventory | GET — effective merged attributes (stub) |
| `/processing/inspections` | processing | POST — create inspection record |
| `/processing/tests` | processing | POST — create test record |
| `/processing/issues` | processing | POST — create issue record |
| `/processing/issues/:id/status` | processing | POST — update issue status (stub) |
| `/processing/service-actions` | processing | POST — create service action |
| `/processing/disassemblies` | processing | POST — create disassembly record |
| `/processing/items/:itemId/history` | processing | GET — grouped processing history |
| `/storage/items/:itemId/relocate` | storage | POST — move item to location |
| `/storage/items/:itemId/lifecycle-status` | storage | POST — change lifecycle status |
| `/storage/items/:itemId/sale-status` | storage | POST — change sale status |
| `/storage/items/:itemId/reserve` | storage | POST — create reservation |
| `/storage/items/:itemId/release` | storage | POST — release reservation |
| `/storage/items/:itemId/location-history` | storage | GET — location assignment history |
| `/storage/status-definitions/lifecycle` | storage | GET — list lifecycle codes (stub) |
| `/storage/status-definitions/sale` | storage | GET — list sale codes (stub) |
| `/media/assets/upload-url` | media | POST — initiate upload (pre-signed URL) |
| `/media/assets/:id/confirm` | media | POST — confirm upload complete |
| `/media/assets/:id` | media | GET, DELETE |
| `/media/attachments` | media | GET (ownerType+ownerId), POST |
| `/media/attachments/:id` | media | DELETE |
| `/identity/users` | identity | Stub |
| `/identity/roles` | identity | Stub |
| `/audit/events` | audit | GET with filters |
| `/audit/entity/:type/:id` | audit | GET entity-specific history |
| `/health` | app | GET — liveness check |
