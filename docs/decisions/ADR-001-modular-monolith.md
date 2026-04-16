# ADR-001: Modular Monolith Architecture

**Status:** Accepted  
**Date:** 2024-01-01

## Context

We need to choose an architectural style for a system that:
- Is developed by a small team (1–5 people)
- Needs to be deployable with minimal infrastructure (Docker Compose locally, single VPS or container in production)
- Is open-source and must be easy to set up by contributors
- Has clear domain boundaries (catalog, inventory, processing, storage, media, identity, audit)
- May grow in complexity over time

## Options Considered

1. **Microservices** — separate services per domain
2. **Modular Monolith** — single deployable with module boundaries
3. **Flat Monolith** — single app with no enforced structure

## Decision

**Modular Monolith.**

## Rationale

| Factor | Modular Monolith | Microservices |
|---|---|---|
| Dev setup complexity | Low (Docker Compose with 2–3 services) | High (orchestrator, service mesh, registries) |
| Operational overhead | Low (single deployment unit) | High (deploy/monitor N services) |
| Team size fit | Excellent for small teams | Requires dedicated infra work |
| Module isolation | Enforced by convention + architecture | Enforced by process boundaries |
| Refactoring cost | Low (in-process, single repo) | High (cross-service contracts) |
| Future migration | Can extract modules later if needed | — |

A flat monolith is rejected because it accumulates shared state, circular dependencies, and untestable code over time.

Microservices are rejected at this stage — the team is small, the domain is not yet fully stabilized, and the operational overhead is unjustifiable.

## Consequences

- All modules share a process and database
- Module boundaries are enforced by code conventions (layer structure, dependency injection, no cross-module repository access)
- A static analysis tool (e.g. `dependency-cruiser`) should be added to enforce boundaries in CI
- If the team grows or specific modules need independent scaling, they can be extracted to services without breaking the domain model
