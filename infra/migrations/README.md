# Database Migrations

This project uses **Prisma Migrate** for schema management.

Migrations are auto-generated from `apps/api/prisma/schema.prisma` and stored in `apps/api/prisma/migrations/`.

## Commands

```bash
# Create a new migration (development)
cd apps/api
pnpm exec prisma migrate dev --name describe_your_change

# Apply all pending migrations (CI / production)
pnpm exec prisma migrate deploy

# Reset database and reapply all migrations (development only — DESTRUCTIVE)
pnpm exec prisma migrate reset

# Or via Makefile:
make db-migrate
make db-reset
```

## Naming Convention

Migration names must be descriptive:

```
# Good
add_storage_location_type_column
create_processing_records_table
add_audit_events_indexes

# Bad
migration1
fix
update
```

## Rules

1. Never edit a migration file that has already been applied to production.
2. Every schema change in `schema.prisma` must be accompanied by a migration.
3. Migrations should be forward-only (avoid down migrations for simplicity).
4. Data migrations (backfills) are separate scripts in `infra/seeds/` or standalone scripts.

## Migration History

Migrations are stored in `apps/api/prisma/migrations/` and committed to the repository.
