#!/bin/bash
# =============================================================================
# CI quality gate — run before merging.
# =============================================================================

set -e

echo "[ci] Running type check..."
pnpm typecheck

echo "[ci] Running lint..."
pnpm lint

echo "[ci] Running unit tests..."
pnpm test:unit

echo "[ci] All checks passed."
