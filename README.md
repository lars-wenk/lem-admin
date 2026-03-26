# lem-admin

`lem-admin` is the internal control tower for the LEM ecosystem. It provides governance, observability, operational tooling, and configuration management across `lem-app`, `lem-api`, `lem-thinking`, `lem-workflow`, `lem-platform`, and `lem-collab`.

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

Copy `.env.example` to `.env.local` and provide the Keycloak and service integration values. The app supports a mock data mode through `LEMSVC_MOCK_MODE=true` so the shell can render before live integrations exist.

## Keycloak and RBAC

- Authentication is designed around Keycloak OIDC.
- Role checks are handled in the server layout and route metadata.
- Org-scoped vs platform-scoped permissions are modeled separately.

See [docs/architecture/admin-platform-architecture.md](/Users/Q460346/Documents/Projects/ideas/lem-admin/docs/architecture/admin-platform-architecture.md) for the implementation blueprint and [docs/architecture/admin-domain-model.md](/Users/Q460346/Documents/Projects/ideas/lem-admin/docs/architecture/admin-domain-model.md) for the core admin entities.
