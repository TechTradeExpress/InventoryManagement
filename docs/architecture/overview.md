# Architecture Overview

## System Description

Inventory Management is a headless, open-source system for tracking used computer parts. It exposes a REST API consumed by any frontend or integration.

## Architecture Style: Modular Monolith

The system is a **single deployable unit** (the API) composed of **independent domain modules** with explicit boundaries. This is not microservices — modules share the same process and database, but they do not share code or data without explicit contracts.

**Why modular monolith:** See [ADR-001](../decisions/ADR-001-modular-monolith.md).

## Deployment View

```
┌─────────────────────────────────────────────┐
│              Docker Compose                  │
│                                             │
│  ┌─────────────┐   ┌────────────────────┐  │
│  │  API (3000) │──►│  PostgreSQL (5432)  │  │
│  │  NestJS     │   └────────────────────┘  │
│  │  Node.js    │                           │
│  │             │   ┌────────────────────┐  │
│  │             │──►│  MinIO / S3 (9000) │  │
│  └─────────────┘   │  (private bucket)  │  │
│                    └────────────────────┘  │
└─────────────────────────────────────────────┘
```

MinIO bucket `inventory-media` is **private by default**. All file access uses pre-signed URLs with short TTLs.

## Module Map

```
apps/api/src/modules/
├── catalog/      ← Product taxonomy (categories, brands, families, variants, attribute definitions)
├── inventory/    ← Physical items — the central aggregate (InventoryItem), source lots, intake records
├── processing/   ← 7 processing record types (inspection, test, issue, service action, disassembly, ...)
├── storage/      ← 7 models: Location, LocationAssignment, status definitions, StatusChangeEvent, Reservation, Valuation
├── media/        ← File uploads (pre-signed URL flow) and polymorphic attachments
├── identity/     ← Users, roles, permissions, API clients, sessions
└── audit/        ← Immutable audit event log (cross-cutting)
```

## Layered Architecture

Each module is structured in four layers:

```
module/
├── domain/           # Pure TypeScript — entities, interfaces, rules
│   ├── entities/
│   ├── repositories/ # contracts (interfaces + Symbol tokens)
│   └── value-objects/
├── application/      # Use cases (commands, queries, handlers)
│   └── use-cases/
├── infrastructure/   # ORM, external services, implementations
│   └── repositories/ # Prisma implementations (stubs throw 'Not implemented')
└── api/              # HTTP — controllers, request/response DTOs
```

**Dependency direction:** `api → application → domain ← infrastructure`

The domain layer has zero framework dependencies. Infrastructure depends on domain (implements its contracts). Application layer orchestrates domain through repository interfaces.

## Request Lifecycle

```
HTTP Request
     │
     ▼
NestJS Router
     │
     ▼
Guard (JwtAuthGuard)
     │
     ▼
Interceptors (RequestId, Logging)
     │
     ▼
Controller (api layer)
     │
     ▼
Use Case (application layer)
     │
     ├── Repository Contract (domain)
     │         │
     │         ▼
     │   Prisma Repository (infrastructure)
     │         │
     │         ▼
     │     PostgreSQL
     │
     ▼
Response DTO
     │
     ▼
HTTP Response
```

## Actor Model

All mutation operations record **who** performed them using a denormalized pair of string fields:

```
actorType  String  — "user" | "api_client" | "system"
actorId    String  — UUID of the actor
```

This pattern is used on: `InventoryItem`, `LocationAssignment`, `StatusChangeEvent`, `Reservation`, `DisassemblyRecord`, `IssueRecord`, `ServiceActionRecord`, `InspectionRecord`, `TestRecord`, `MediaAttachment`, `AuditEvent`, `SourceLot`.

**Why not FKs?**
- System-initiated changes (automated transitions, background jobs) don't have a user row.
- API clients are a separate identity type from users.
- Deleted users don't break audit history.
- Actor validation is the responsibility of the authentication layer, not the domain.

## Cross-Cutting Concerns

| Concern | How |
|---|---|
| Authentication | JWT via Passport (`identity` module) |
| Authorization | Role/permission guards (TODO) |
| Validation | class-validator on all DTOs |
| Error handling | `HttpExceptionFilter` — unified error format |
| Request tracing | `RequestIdInterceptor` — X-Request-ID header |
| Audit trail | `AuditModule` — modules emit events (TODO: EventEmitter) |
| Logging | `LoggingInterceptor` — method, path, status, duration |
| File storage | MinIO (private bucket, pre-signed URL access) |
