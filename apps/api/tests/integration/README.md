# Integration Tests

Integration tests verify that infrastructure implementations (repositories) work correctly against a real database.

## Requirements

- A running PostgreSQL instance (see `docker-compose.test.yml`)
- Environment variables set (copy `.env.example` to `.env.test`)

## Running

```bash
# Start test database
docker compose -f infra/docker/compose/docker-compose.test.yml up -d db

# Run integration tests
pnpm test:integration
```

## Structure

```
integration/
├── catalog/
│   └── prisma-category.repository.spec.ts
├── inventory/
│   └── prisma-inventory-item.repository.spec.ts
└── setup/
    ├── test-database.ts    # DB connection setup/teardown
    └── fixtures.ts         # Test data helpers
```

## Guidelines

- Each test file should clean up its own data in `afterEach`/`afterAll`
- Use database transactions to isolate tests where possible
- Never use production database — always test database
- Keep test data entirely fictional (see `tests/fixtures/`)
