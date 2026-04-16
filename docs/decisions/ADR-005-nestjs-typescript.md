# ADR-005: NestJS + TypeScript as Backend Framework

**Status:** Accepted  
**Date:** 2024-01-01

## Context

We need a Node.js framework for the REST API. The framework should:
- Support the modular monolith structure well
- Provide dependency injection for testability
- Have good TypeScript support
- Be maintainable by open-source contributors

## Options Considered

1. **NestJS** — opinionated framework with DI, modules, decorators
2. **Express + TypeScript** — minimal, manual wiring
3. **Fastify + TypeScript** — minimal but faster than Express
4. **Hono** — modern, lightweight

## Decision

**NestJS 10 with TypeScript 5.**

## Rationale

NestJS's module system maps directly to our domain module architecture. Each domain module becomes a NestJS `@Module()` with explicit providers and exports. This makes the module boundaries visible and enforced by the framework.

Key NestJS features used:
- `@Module()` for domain module encapsulation
- `@Injectable()` + DI tokens (`Symbol()`) for repository injection
- `@Controller()` for route grouping by domain
- `Guards` for JWT authentication
- `Interceptors` for cross-cutting (request ID, logging)
- `Filters` for unified error handling
- `ValidationPipe` for DTO validation via class-validator
- `@nestjs/swagger` for OpenAPI generation

## Trade-offs

**NestJS pros:**
- Module system = less boilerplate for our architecture
- Strong ecosystem for all needed features
- Good test utilities (`@nestjs/testing`)
- Large community, good documentation

**NestJS cons:**
- Steeper learning curve (decorators, DI)
- More opinionated than Express
- Decorator metadata requires `emitDecoratorMetadata: true`
- Can obscure what's happening under the hood for beginners

Express/Fastify alternatives would require more manual architecture wiring to achieve the same module isolation.

## Consequences

- `tsconfig.json` requires `emitDecoratorMetadata: true` and `experimentalDecorators: true`
- `reflect-metadata` must be imported first in `main.ts`
- Prisma ORM for database — integrates cleanly with NestJS DI
- `@nestjs/config` + Joi for env validation
- `@nestjs/jwt` + Passport for authentication
