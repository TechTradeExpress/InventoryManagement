# Deployment Model

## Local Development

```
Developer Machine
└── Docker Compose
    ├── api (NestJS, port 3000)
    ├── db  (PostgreSQL 16, port 5432)
    └── storage (MinIO, ports 9000/9001)
```

Start with: `make docker-dev`

## Production (Single Server)

The system is designed to run on a single server with Docker Compose. No Kubernetes, no service mesh.

```
VPS / Cloud VM
└── Docker Compose (production)
    ├── api (NestJS, internal)
    ├── db  (PostgreSQL, internal only — never expose publicly)
    └── nginx / caddy (reverse proxy, TLS termination, port 443)
```

The API container never exposes its port directly to the internet — traffic goes through a reverse proxy.

## Environment Variables

All runtime configuration comes from environment variables. See `.env.example` for the full list.

Critical variables for production:
- `DB_PASSWORD` — strong random password
- `JWT_SECRET` / `JWT_REFRESH_SECRET` — min 64-char random secrets
- `STORAGE_ACCESS_KEY` / `STORAGE_SECRET_KEY` — strong credentials
- `APP_ENV=production` — disables Swagger UI

## Scaling Considerations

The modular monolith runs as a **single process**. If horizontal scaling is needed:
- Run multiple API containers behind a load balancer
- PostgreSQL remains a single instance (or use managed PostgreSQL with read replicas)
- Object storage (MinIO / S3) is already stateless and scales independently

If specific modules need independent scaling in the future, they can be extracted to separate services — the domain boundaries are already drawn.

## Backups

- PostgreSQL: scheduled `pg_dump` or use managed database backups
- Object storage: MinIO supports bucket replication; for cloud deployments use S3 versioning

## Zero-Downtime Deployments

1. Build new Docker image
2. Run `prisma migrate deploy` (backwards-compatible migrations only)
3. Rolling restart of API containers

Breaking migrations require maintenance window.
