# lem-admin

`lem-admin` is the internal control tower for the LEM ecosystem. It provides governance, observability, operational tooling, and configuration management across `lem-app`, `lem-api`, `lem-thinking`, `lem-workflow`, and `lem-collab`.

## Stack

- Next.js 15
- React 19
- TypeScript
- App Router with a server-oriented admin shell

## Run

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and provide the Keycloak and direct service integration values. The app supports a mock data mode through `LEMSVC_MOCK_MODE=true` so the shell can render before live integrations exist.

## Keycloak and RBAC

- Authentication uses Keycloak OIDC through `next-auth`.
- Role checks are handled in the server layout and route metadata.
- Org-scoped vs platform-scoped permissions are modeled separately.

Required env vars:

- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`
- `KEYCLOAK_ISSUER_URL`
- `KEYCLOAK_CLIENT_ID`
- `KEYCLOAK_CLIENT_SECRET`

## Docker

`lem-admin` is now deployable through Docker Compose like the other LEM services.

Local build:

```bash
docker compose build
docker compose up -d
```

VPS setup:

1. Copy `.env.docker.example` to `.env.docker`
2. Set `NEXTAUTH_URL` to the public admin URL
3. Set the Keycloak issuer, client id, and client secret
4. Point `LEMSVC_API_BASE_URL`, `LEMSVC_THINKING_BASE_URL`, and `LEMSVC_WORKFLOW_BASE_URL` at the internal Docker network service names or your internal URLs
5. Run `docker compose up -d --build`

Files:

- [Dockerfile](/Users/Q460346/Documents/Projects/ideas/lem-admin/Dockerfile)
- [docker-compose.yml](/Users/Q460346/Documents/Projects/ideas/lem-admin/docker-compose.yml)
- [.env.docker.example](/Users/Q460346/Documents/Projects/ideas/lem-admin/.env.docker.example)
- [.dockerignore](/Users/Q460346/Documents/Projects/ideas/lem-admin/.dockerignore)

Notes:

- The image uses Next.js `standalone` output for a smaller runtime container
- The container listens on port `3000`
- The default healthcheck targets `/login`
- The compose file joins the shared `lem-internal` network by default
- `lem-admin` does not require `lem-platform` as a runtime dependency in the current deployment model
- If you terminate TLS at a reverse proxy, keep `NEXTAUTH_URL` on the public HTTPS URL

See [docs/architecture/admin-platform-architecture.md](/Users/Q460346/Documents/Projects/ideas/lem-admin/docs/architecture/admin-platform-architecture.md) for the implementation blueprint and [docs/architecture/admin-domain-model.md](/Users/Q460346/Documents/Projects/ideas/lem-admin/docs/architecture/admin-domain-model.md) for the core admin entities.
