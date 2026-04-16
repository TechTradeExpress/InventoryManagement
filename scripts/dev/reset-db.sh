#!/bin/bash
# =============================================================================
# Reset and reseed the development database.
# WARNING: This is destructive. All data will be lost.
# =============================================================================

set -e

echo "WARNING: This will reset the development database."
echo "All data will be lost. Press Ctrl+C to abort."
sleep 3

echo "[reset-db] Resetting Prisma migrations..."
cd "$(dirname "$0")/../../apps/api"
pnpm exec prisma migrate reset --force

echo "[reset-db] Applying migrations..."
pnpm exec prisma migrate deploy

echo "[reset-db] Seeding development data..."
pnpm exec ts-node ../../infra/seeds/development/seed.ts

echo "[reset-db] Done."
