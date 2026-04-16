# =============================================================================
# Inventory Management API — Multi-stage Dockerfile
# =============================================================================

# ---------------------------------------------------------------------------
# Stage: base — shared node setup
# ---------------------------------------------------------------------------
FROM node:20-alpine AS base

RUN apk add --no-cache libc6-compat
RUN corepack enable && corepack prepare pnpm@9.1.0 --activate

WORKDIR /app

# Copy package manifests
COPY package.json pnpm-lock.yaml* ./
COPY prisma ./prisma/

# ---------------------------------------------------------------------------
# Stage: deps — install all dependencies
# ---------------------------------------------------------------------------
FROM base AS deps

RUN pnpm install --frozen-lockfile

# ---------------------------------------------------------------------------
# Stage: development — hot-reload dev server
# ---------------------------------------------------------------------------
FROM base AS development

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN pnpm exec prisma generate

EXPOSE 3000

CMD ["pnpm", "dev"]

# ---------------------------------------------------------------------------
# Stage: builder — compile TypeScript
# ---------------------------------------------------------------------------
FROM base AS builder

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN pnpm exec prisma generate
RUN pnpm build

# ---------------------------------------------------------------------------
# Stage: production — minimal runtime image
# ---------------------------------------------------------------------------
FROM node:20-alpine AS production

RUN apk add --no-cache libc6-compat
RUN corepack enable && corepack prepare pnpm@9.1.0 --activate

WORKDIR /app

ENV NODE_ENV=production

# Copy only production dependencies
COPY package.json pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile --prod

# Copy compiled output and Prisma client
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder /app/prisma ./prisma

# Non-root user for security
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nestjs
USER nestjs

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/api/v1/health || exit 1

CMD ["node", "dist/main/main.js"]
