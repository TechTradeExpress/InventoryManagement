-- PostgreSQL initialization
-- This script runs once on first container start.

-- Enable UUID generation (used by Prisma)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable case-insensitive text (optional, useful for slugs/email lookups)
CREATE EXTENSION IF NOT EXISTS "citext";
