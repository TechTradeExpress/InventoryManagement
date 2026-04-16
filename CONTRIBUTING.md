# Contributing Guide

Thank you for contributing to Inventory Management. This document covers architecture principles, coding conventions, and workflow rules.

## Table of Contents

- [Architecture Principles](#architecture-principles)
- [Module Structure](#module-structure)
- [Coding Conventions](#coding-conventions)
- [Working with Docker](#working-with-docker)
- [Database Migrations](#database-migrations)
- [Testing Requirements](#testing-requirements)
- [Security Rules](#security-rules)
- [Pull Request Process](#pull-request-process)

---

## Architecture Principles

This project is a **modular monolith**. These rules are non-negotiable:

### 1. Module Boundaries

Each domain module (`catalog`, `inventory`, `processing`, `storage`, `media`, `identity`, `audit`) is a self-contained unit. A module:
- **owns** its data (tables, entities)
- **exposes** an application interface (use cases / service interfaces)
- **does not** write directly to another module's tables
- **does not** bypass another module via shared helpers

### 2. Layered Architecture

Every module follows this four-layer structure:

```
module/
├── domain/           # Entities, value objects, repository interfaces, domain rules
├── application/      # Use cases, commands, queries, DTOs
├── infrastructure/   # Repository implementations, external adapters, Prisma
└── api/              # Controllers, route definitions, request/response schemas
```

**Allowed dependency direction:** `api → application → domain ← infrastructure`

Infrastructure implements domain interfaces. The domain has zero framework dependencies.

### 3. Use Cases, Not "Services"

Business logic lives in **use cases** (`application/use-cases/`). A use case:
- Has a single, clear responsibility
- Is named after the action it performs (`CreateInventoryItemUseCase`)
- Receives a typed command/query DTO
- Returns a typed result

Do not build fat service classes that accumulate methods over time.

### 4. Explicit Contracts Between Modules

Modules communicate through application-layer interfaces defined in each module. If module A needs data from module B, it:
- Calls B's use case or application service interface
- Never imports B's infrastructure or domain entities directly (except for reference types)

### 5. Shared Code Is Minimal

`src/shared/` contains only:
- Framework-level utilities (filters, interceptors, pipes)
- Generic DTOs (pagination, API response envelope)
- Type helpers with no business logic

Shared must not own business logic. If you find business logic drifting into shared, it belongs in a module.

---

## Module Structure

Reference implementation for the `catalog` module:

```
src/modules/catalog/
├── domain/
│   ├── entities/             # Pure TypeScript interfaces / classes
│   ├── repositories/         # Repository contracts (interfaces)
│   └── value-objects/        # Value objects, enums
├── application/
│   ├── use-cases/            # One file per use case
│   └── dto/                  # Application-level DTOs
├── infrastructure/
│   ├── repositories/         # Prisma repository implementations
│   └── catalog.infrastructure.module.ts
├── api/
│   ├── catalog.controller.ts
│   └── dto/                  # Request/response DTOs (with class-validator)
├── catalog.module.ts
└── README.md
```

---

## Coding Conventions

- **Language:** TypeScript strict mode (`strict: true`)
- **Naming:** camelCase for variables/functions, PascalCase for classes/interfaces, kebab-case for file names
- **Module files:** `{name}.module.ts`, `{name}.controller.ts`, `{name}.repository.ts`
- **Use case files:** `{verb}-{noun}.use-case.ts` (e.g., `create-inventory-item.use-case.ts`)
- **No magic strings:** use constants or enums
- **No `any`:** treat ESLint `@typescript-eslint/no-explicit-any` as error

---

## Working with Docker

### Development environment

```bash
make docker-dev      # Start all services with dev overrides
make docker-down     # Stop all services
make docker-logs     # Follow logs
```

### Adding new services

If a new infrastructure service is needed:
- Add it to `docker-compose.dev.yml` behind a profile or clearly labelled as `dev-only`
- Document it in `docs/operations/`
- Do not add production-cloud-specific services to the Compose files
- Use localhost-resolvable service names only

### Docker rules

- Never hardcode IPs in Compose files — use service names
- Never bake secrets into Docker images — pass via environment
- Multi-stage Dockerfile: `development` stage for dev, `production` stage for build

---

## Database Migrations

This project uses **Prisma Migrate** for schema management.

```bash
# Create a new migration after changing schema.prisma
cd apps/api
pnpm exec prisma migrate dev --name describe_your_change

# Apply migrations in CI/production
pnpm exec prisma migrate deploy

# Reset (development only — destructive)
make db-reset
```

Rules:
- Every schema change must have a migration
- Migration names must be descriptive (`add_processing_notes`, not `migration1`)
- Never edit a migration that has already been applied to production
- Seed data lives in `infra/seeds/`, not in migrations

---

## Testing Requirements

| Type | Location | Requirement |
|---|---|---|
| Unit | `tests/unit/` | Required for all use cases and domain logic |
| Integration | `tests/integration/` | Required for repository implementations |
| E2E | `tests/e2e/` | Required for all API endpoints |

```bash
make test-unit         # Fast, no DB required
make test-integration  # Requires test DB
make test-e2e          # Requires full running environment
```

---

## Security Rules

**These rules are absolute. Violations block merges.**

1. **Never commit secrets.** No tokens, passwords, API keys, or private endpoints in any file.
2. **Never commit `.env` files.** Only `.env.example` with `CHANGE_ME` placeholders is allowed.
3. **Never hardcode private hosts.** Use `localhost`, `127.0.0.1`, or `example.local` in all examples.
4. **No demo/seed data with real personal information.** All demo data must be entirely fictional.
5. **Never bypass authentication in production code.** Test bypasses belong in test fixtures only.

If you accidentally commit a secret, treat it as compromised immediately and rotate it.

---

## Pull Request Process

1. Fork the repository and create a feature branch: `feature/short-description`
2. Follow the architecture and coding conventions above
3. Write tests covering your change
4. Ensure `make lint` and `make typecheck` pass
5. Update relevant documentation in `docs/`
6. Submit a PR with a clear description of the change and why it was made

For significant architectural changes, open an issue and discuss before submitting a PR. New ADRs (Architecture Decision Records) belong in `docs/decisions/`.
