# Inventory Management

Open-source headless inventory management system for used computer parts, whole devices, and component bundles.

## Overview

This project is a **modular monolith** with a REST API, designed to run locally via Docker Compose and be deployed as a single backend service. It is headless by design — the API serves any frontend (web app, mobile, CLI) and any third-party integrations.

**Core capabilities:**
- Catalog management (categories, brands, product families, variants)
- Inventory tracking of individual used items with status workflows
- Processing records (inspection, testing, repair, dismantling)
- Storage location management
- Media asset management (photos, attachments)
- Role-based access control
- Full audit trail

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js 20+ |
| Framework | NestJS 10 |
| Language | TypeScript 5 |
| Database | PostgreSQL 16 |
| ORM | Prisma 5 |
| Auth | JWT (Passport.js) |
| Storage | S3-compatible (MinIO in dev) |
| Container | Docker + Compose |
| Package manager | pnpm workspaces |

## Quick Start

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/) and Docker Compose
- [Node.js](https://nodejs.org/) 20+
- [pnpm](https://pnpm.io/) 9+

### 1. Clone and configure

```bash
git clone https://github.com/your-org/inventory-management.git
cd inventory-management

# Create local environment file
cp .env.example .env

# Edit .env — replace all CHANGE_ME values
# Generate secrets with: make gen-secret
```

### 2. Start with Docker Compose (recommended)

```bash
# Start all services (API + PostgreSQL + MinIO)
make docker-dev

# Or manually:
docker compose -f infra/docker/compose/docker-compose.yml \
               -f infra/docker/compose/docker-compose.dev.yml up
```

### 3. Run database migrations

```bash
make db-migrate
```

### 4. Seed development data

```bash
make db-seed
```

The API will be available at `http://localhost:3000/api/v1`.

### 5. Local development (without Docker for API)

```bash
# Start only infrastructure (db + storage)
docker compose -f infra/docker/compose/docker-compose.yml up db storage -d

# Install dependencies
make install

# Start API in watch mode
make dev
```

## Running Tests

```bash
make test          # all tests
make test-unit     # unit tests only
make test-e2e      # end-to-end tests (requires running DB)
```

## API Documentation

- OpenAPI spec: [`apps/api/openapi/openapi.yaml`](apps/api/openapi/openapi.yaml)
- Base URL: `http://localhost:3000/api/v1`
- Swagger UI: `http://localhost:3000/api/docs` (development only)

## Project Structure

```
/
├── apps/
│   ├── api/                  # Main backend (NestJS)
│   └── admin-web/            # Admin frontend (placeholder)
├── packages/
│   ├── api-contracts/        # Shared API types
│   ├── shared-types/         # Common TypeScript types
│   └── config-presets/       # Shared ESLint/TS config
├── infra/
│   ├── docker/compose/       # Docker Compose files
│   ├── migrations/           # Database migrations (Prisma)
│   └── seeds/                # Seed data (dev/test/demo)
├── docs/
│   ├── architecture/         # Architecture documentation
│   ├── domain/               # Domain model documentation
│   ├── decisions/            # Architecture Decision Records
│   └── development/          # Development guides
└── scripts/                  # Dev and CI scripts
```

See [`docs/architecture/overview.md`](docs/architecture/overview.md) for the full architecture description.

## Documentation

| Document | Description |
|---|---|
| [Architecture Overview](docs/architecture/overview.md) | System design and module boundaries |
| [Domain Entities](docs/domain/entities.md) | Core domain model |
| [API Architecture](docs/architecture/api-architecture.md) | REST API conventions |
| [Dependency Rules](docs/architecture/dependency-rules.md) | Module dependency constraints |
| [Development Setup](docs/development/setup.md) | Detailed setup guide |
| [Contributing](CONTRIBUTING.md) | How to contribute |
| [Security](SECURITY.md) | Security policy |

## Security

- **Never commit `.env` files** — use `.env.example` as a template
- All secrets must use `CHANGE_ME` as placeholder in examples
- See [SECURITY.md](SECURITY.md) for the full security policy

## License

MIT — see [LICENSE](LICENSE)
