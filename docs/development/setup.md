# Development Setup

## Prerequisites

| Tool | Minimum version | Install |
|---|---|---|
| Node.js | 20.x | https://nodejs.org/ |
| pnpm | 9.x | `npm install -g pnpm` |
| Docker | 24.x | https://docs.docker.com/get-docker/ |
| Docker Compose | 2.x | Included with Docker Desktop |

## First-Time Setup

```bash
# 1. Clone the repository
git clone https://github.com/your-org/inventory-management.git
cd inventory-management

# 2. Install all dependencies (monorepo root)
pnpm install

# 3. Set up environment
cp .env.example .env
# Edit .env — replace all CHANGE_ME values
# Generate JWT secret: make gen-secret

# 4. Start infrastructure services
docker compose -f infra/docker/compose/docker-compose.yml \
               -f infra/docker/compose/docker-compose.dev.yml \
               up db storage -d

# 5. Run database migrations
cd apps/api
pnpm exec prisma migrate dev

# 6. Seed development data
pnpm exec ts-node ../../infra/seeds/development/seed.ts

# 7. Start the API in watch mode
pnpm dev
```

The API will be at `http://localhost:3000/api/v1`.  
Swagger UI: `http://localhost:3000/api/docs`.  
MinIO console: `http://localhost:9001`.

## Daily Development

```bash
# Start everything with Docker (API + DB + storage, hot reload)
make docker-dev

# Or: start only infra and run API locally
docker compose -f infra/docker/compose/docker-compose.yml up db storage -d
cd apps/api && pnpm dev
```

## Useful Commands

```bash
make help           # All available commands
make test           # All tests
make lint           # ESLint
make typecheck      # TypeScript type check
make db-studio      # Open Prisma Studio (DB browser)
make gen-secret     # Generate a random secret key
```

## Adding a New Module Feature

1. Define entities in `modules/{name}/domain/entities/`
2. Define repository interface in `modules/{name}/domain/repositories/`
3. Implement the use case in `modules/{name}/application/use-cases/`
4. Implement the repository in `modules/{name}/infrastructure/repositories/`
5. Add the controller method in `modules/{name}/api/{name}.controller.ts`
6. Register providers in `{name}.module.ts`
7. Write a unit test in `tests/unit/{name}/`

## Adding a New Module

1. Create the directory structure following the reference (`catalog` module)
2. Create `{name}.module.ts` with `@Module()` decorator
3. Register it in `app.module.ts`
4. Add Prisma models to `prisma/schema.prisma` and run `pnpm exec prisma migrate dev`
5. Add OpenAPI paths to `openapi/openapi.yaml`
6. Write a README.md in the module directory
