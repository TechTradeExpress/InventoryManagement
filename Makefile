# =============================================================================
# Inventory Management — Makefile
# Common development commands. Run `make help` to see all targets.
# =============================================================================

.PHONY: help dev build test lint typecheck \
        docker-up docker-down docker-logs docker-build \
        db-migrate db-seed db-reset db-studio \
        install clean

# Default target
help:
	@echo ""
	@echo "Inventory Management — Available commands:"
	@echo ""
	@echo "  Development"
	@echo "    make dev             Start API in development mode (hot reload)"
	@echo "    make install         Install all dependencies"
	@echo "    make build           Build for production"
	@echo ""
	@echo "  Quality"
	@echo "    make test            Run all tests"
	@echo "    make test-unit       Run unit tests only"
	@echo "    make test-e2e        Run end-to-end tests"
	@echo "    make lint            Run ESLint across all packages"
	@echo "    make typecheck       Run TypeScript type checking"
	@echo ""
	@echo "  Docker"
	@echo "    make docker-up       Start all services (Docker Compose)"
	@echo "    make docker-down     Stop all services"
	@echo "    make docker-logs     Follow service logs"
	@echo "    make docker-build    Rebuild Docker images"
	@echo "    make docker-dev      Start development environment with overrides"
	@echo ""
	@echo "  Database"
	@echo "    make db-migrate      Run pending Prisma migrations"
	@echo "    make db-seed         Seed development database"
	@echo "    make db-reset        Reset and reseed database (DESTRUCTIVE)"
	@echo "    make db-studio       Open Prisma Studio"
	@echo ""
	@echo "  Utilities"
	@echo "    make gen-secret      Generate a random secret key"
	@echo "    make repomix         Pack repo to local/repomix-output.xml (via Docker)"
	@echo "    make clean           Remove build artifacts and node_modules"
	@echo ""

# ---------------------------------------------------------------------------
# Development
# ---------------------------------------------------------------------------

install:
	pnpm install

dev:
	pnpm dev

build:
	pnpm build

# ---------------------------------------------------------------------------
# Quality
# ---------------------------------------------------------------------------

test:
	pnpm test

test-unit:
	pnpm test:unit

test-integration:
	pnpm test:integration

test-e2e:
	pnpm test:e2e

lint:
	pnpm lint

typecheck:
	pnpm typecheck

# ---------------------------------------------------------------------------
# Docker
# ---------------------------------------------------------------------------

COMPOSE_BASE=infra/docker/compose/docker-compose.yml
COMPOSE_DEV=infra/docker/compose/docker-compose.dev.yml
COMPOSE_TEST=infra/docker/compose/docker-compose.test.yml

docker-up:
	docker compose -f $(COMPOSE_BASE) up -d

docker-dev:
	docker compose -f $(COMPOSE_BASE) -f $(COMPOSE_DEV) up

docker-down:
	docker compose -f $(COMPOSE_BASE) -f $(COMPOSE_DEV) down

docker-logs:
	docker compose -f $(COMPOSE_BASE) logs -f

docker-build:
	docker compose -f $(COMPOSE_BASE) build --no-cache

docker-test:
	docker compose -f $(COMPOSE_BASE) -f $(COMPOSE_TEST) up --abort-on-container-exit

# ---------------------------------------------------------------------------
# Database
# ---------------------------------------------------------------------------

db-migrate:
	pnpm db:migrate

db-seed:
	pnpm db:seed

db-reset:
	@echo "WARNING: This will reset your database. Ctrl+C to abort."
	@sleep 3
	pnpm db:reset

db-studio:
	cd apps/api && pnpm exec prisma studio

# ---------------------------------------------------------------------------
# Utilities
# ---------------------------------------------------------------------------

gen-secret:
	@node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

repomix:
	docker run -v .:/app -it --rm ghcr.io/yamadashy/repomix

git-config-apply:
	@echo "[include]" >> .git/config
	@echo "    path = ../local/.gitconfig" >> .git/config
	@echo "local/.gitconfig dołączony do .git/config"
	@echo "Sprawdź: git config user.name"

clean:
	find . -name "node_modules" -type d -prune -exec rm -rf '{}' +
	find . -name "dist" -type d -prune -exec rm -rf '{}' +
	find . -name "build" -type d -prune -exec rm -rf '{}' +
	find . -name "coverage" -type d -prune -exec rm -rf '{}' +
