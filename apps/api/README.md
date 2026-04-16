# API — Inventory Management Backend

This is the main backend application for the Inventory Management system. It is a NestJS modular monolith exposing a REST API on `/api/v1`.

## Stack

- **NestJS 10** — framework with module system, DI, pipes, guards, interceptors
- **Prisma 5** — ORM for PostgreSQL
- **Passport + JWT** — authentication
- **class-validator** — request DTO validation
- **@nestjs/swagger** — OpenAPI documentation generation

## Project Structure

```
src/
├── main/             # Entry point (main.ts)
├── app/              # Root module and health controller
├── bootstrap/        # App setup (Swagger, pipes, CORS, Helmet)
├── config/           # Configuration factory and env validation
├── modules/          # Domain modules (catalog, inventory, ...)
│   ├── catalog/
│   ├── inventory/
│   ├── processing/
│   ├── storage/
│   ├── media/
│   ├── identity/
│   └── audit/
└── shared/           # Framework utilities (filters, interceptors, guards, DTOs)
    ├── database/     # PrismaService
    ├── decorators/
    ├── dto/
    ├── filters/
    ├── guards/
    └── interceptors/
```

## Module Pattern

Each module follows a strict four-layer structure:

```
modules/{name}/
├── domain/           # Entities (interfaces), repository contracts, value objects
├── application/      # Use cases (commands + queries), application DTOs
├── infrastructure/   # Prisma repositories, external adapters
└── api/              # Controllers, request/response DTOs
```

See the `catalog` module for the reference implementation.

## Running Locally

```bash
# Install dependencies
pnpm install

# Copy and configure env
cp ../../.env.example ../../.env

# Run database migrations
pnpm db:migrate

# Start in watch mode
pnpm dev
```

## API Documentation

Swagger UI is available at `http://localhost:3000/api/docs` in development.

The machine-readable OpenAPI spec is at [`openapi/openapi.yaml`](openapi/openapi.yaml).

## Tests

```bash
pnpm test          # all tests
pnpm test:unit     # unit tests (no DB)
pnpm test:e2e      # end-to-end (requires running DB)
pnpm test:cov      # with coverage report
```
