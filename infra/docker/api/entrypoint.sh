#!/bin/sh
# =============================================================================
# API container entrypoint
# Runs Prisma migrations before starting the server.
# =============================================================================

set -e

echo "[entrypoint] Running database migrations..."
npx prisma migrate deploy

echo "[entrypoint] Starting API server..."
exec node dist/main/main.js
