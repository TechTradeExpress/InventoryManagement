# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability, **do not open a public GitHub issue**.

Please report it privately by emailing: `security@example.local`  
_(Replace with your actual security contact before publishing this repository.)_

Include in your report:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested remediation (if any)

You will receive an acknowledgement within 48 hours and a resolution timeline within 7 days.

---

## What Not to Commit

This is a **public repository**. The following must never appear in any commit:

### Absolutely Forbidden

| Category | Examples |
|---|---|
| Secrets and tokens | JWT secrets, API keys, OAuth tokens, webhook secrets |
| Passwords | Database passwords, admin passwords, service credentials |
| Private keys and certificates | `.pem`, `.key`, `.p12`, private SSH keys |
| Real infrastructure details | Private IP addresses, internal hostnames, VPN addresses |
| Private domain names | Internal domains, staging URLs with real credentials |
| Real user data | Real names, emails, phone numbers, addresses |
| Cloud provider credentials | AWS keys, GCP service accounts, Azure secrets |

### How to Identify Violations

Before every commit, check:

```bash
# Search for common secret patterns
git diff --cached | grep -i -E "(password|secret|token|key|credential)" | grep -v "CHANGE_ME" | grep -v "example"
```

Consider installing [git-secrets](https://github.com/awslabs/git-secrets) or [trufflehog](https://github.com/trufflesecurity/trufflehog) as a pre-commit hook.

---

## Configuration Security

### Environment Files

- **`.env.example`** — safe to commit, contains only `CHANGE_ME` placeholders
- **`.env`** — git-ignored, never commit
- **`.env.production`**, **`.env.staging`** — git-ignored, never commit
- All `.env.*` variants are blocked in `.gitignore`

### Generating Secrets

Use cryptographically random values:

```bash
# Generate a 64-byte hex secret
make gen-secret
# Or: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# Generate a UUID
node -e "console.log(require('crypto').randomUUID())"
```

### Minimum Secret Lengths

| Secret | Minimum length |
|---|---|
| `JWT_SECRET` | 64 characters |
| `JWT_REFRESH_SECRET` | 64 characters |
| Database password | 24 characters |
| Storage secret key | 32 characters |

---

## Dependency Security

Run dependency audits regularly:

```bash
pnpm audit
pnpm audit --fix   # auto-fix where possible
```

Keep dependencies up to date with security patches. Dependabot or Renovate are recommended for automated PRs.

---

## API Security

The API enforces the following by default:

- **Authentication required** on all routes except `/api/v1/auth/login` and `/api/v1/health`
- **Rate limiting** configurable via `RATE_LIMIT_TTL` / `RATE_LIMIT_MAX`
- **CORS** restricted to origins in `CORS_ORIGINS`
- **Helmet** HTTP security headers enabled
- **Request IDs** for audit traceability
- **Input validation** via class-validator on all endpoints

---

## Supported Versions

| Version | Supported |
|---|---|
| `main` branch | Yes |
| Tagged releases | Yes (latest minor) |
| Older versions | No |
