# Database Seeds

Seed data for different environments. All data is entirely fictional.

## Environments

| Directory | Purpose |
|---|---|
| `development/` | Rich dataset for local development and manual testing |
| `testing/` | Minimal, deterministic data for automated tests |
| `demo/` | Clean, presentable data for demonstrations |

## Running Seeds

```bash
# Development seed
make db-seed

# Or directly:
cd apps/api
pnpm exec ts-node ../../infra/seeds/development/seed.ts

# Specific environment:
SEED_ENV=demo pnpm exec ts-node ../../infra/seeds/demo/seed.ts
```

## Rules

- All names, emails, and identifiers must be **entirely fictional**
- No real part numbers or serial numbers
- No real prices from actual market data
- No real addresses or private network details
- Use clearly fake domain names: `example.local`, `test.local`
