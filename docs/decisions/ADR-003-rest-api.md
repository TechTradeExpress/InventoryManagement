# ADR-003: REST API as Primary Interface

**Status:** Accepted  
**Date:** 2024-01-01

## Context

The system is headless — the API is consumed by web frontends, mobile apps, and third-party integrations. We need to decide on the API style.

## Options Considered

1. **REST (JSON over HTTP)**
2. **GraphQL**
3. **tRPC**

## Decision

**REST API v1 at `/api/v1/`.**

## Rationale

- REST is universally understood and easy to integrate with any HTTP client
- OpenAPI 3.1 provides machine-readable documentation, client generation, and type safety
- GraphQL adds complexity (resolvers, N+1 problem, schema stitching) that is not justified at this stage
- tRPC requires TypeScript on the client — too restrictive for an open-source project
- REST is better supported in traditional API testing tools (Postman, curl, Insomnia)

## Conventions

- Base prefix: `/api/v1`
- Resources: plural nouns (`/inventory/items`, `/catalog/categories`)
- **Business actions** use dedicated POST endpoints (not generic PATCH): `POST /inventory/items/:id/status`
- No "super PATCH" endpoints that accept arbitrary field mutations for workflow transitions
- Pagination: `?page=1&limit=20`
- Filtering: `?status=AVAILABLE&condition=GOOD`
- Sorting: `?sortBy=createdAt&sortDir=desc`
- Request IDs: `X-Request-ID` header (set by server if not provided by client)
- Error format: `{ statusCode, error, message, requestId, timestamp, path }`
- Success format: `{ data: T }` (single) or `{ data: T[], meta: PaginationMeta }` (collection)

## Consequences

- OpenAPI 3.1 spec is maintained in `apps/api/openapi/openapi.yaml`
- Swagger UI is available at `/api/docs` in non-production environments
- NestJS `@nestjs/swagger` decorators generate the spec automatically (as backup/alternative)
- API versioning through URL prefix — when breaking changes are needed, add `/api/v2/`
