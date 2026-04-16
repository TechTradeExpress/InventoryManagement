# ADR-002: PostgreSQL as Primary Database

**Status:** Accepted  
**Date:** 2024-01-01

## Context

We need a database that:
- Handles relational data well (categories, variants, items with FK relationships)
- Supports JSON columns (flexible product attributes, audit metadata)
- Is widely available in hosting environments
- Works well with our ORM choice (Prisma)
- Is open-source with a strong ecosystem

## Options Considered

1. **PostgreSQL**
2. **MySQL / MariaDB**
3. **SQLite** (for local-only use)

## Decision

**PostgreSQL 16.**

## Rationale

- Excellent JSON support (`jsonb`) — used for `attributes` on `ProductVariant` and `result` on `ProcessingRecord`
- Full-text search capabilities (future use for catalog search)
- Superior constraint and index support (partial indexes, expression indexes)
- Best-in-class consistency guarantees and transaction support
- Native UUID support
- `pg_isready` for health checks in Docker Compose
- Prisma's best-supported target

SQLite is ruled out because it lacks concurrency support needed even for local multi-user use.

MySQL/MariaDB is viable but PostgreSQL's JSON and full-text features are superior for this use case.

## Consequences

- Docker Compose runs `postgres:16-alpine` for local development
- Prisma schema targets `postgresql` provider
- Migrations are managed with `prisma migrate`
- UUID primary keys (not serial integers) — better for future distributed use
