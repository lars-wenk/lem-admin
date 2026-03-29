# lem-admin service contracts

This document defines the real service contracts `lem-admin` uses today for the Phase 1 admin modules. It separates:

- `available now`: real, locally verified endpoints in sibling LEM services
- `gap`: data the current platform does not yet expose as a stable admin contract
- `recommended next contract`: the concrete endpoint to add rather than pushing more inference into `lem-admin`

## 1. Source-of-truth routing

### Organizations

Primary source:

- `lem-api`
- `GET /api/v1/organizations`
- Verified in [organization-routes.ts](/Users/Q460346/Documents/Projects/ideas/lem-api/src/modules/organizations/routes/organization-routes.ts#L31)

Supporting detail:

- `GET /api/v1/organizations/:organizationId/members`
- Verified in [organization-member-routes.ts](/Users/Q460346/Documents/Projects/ideas/lem-api/src/modules/organizations/routes/organization-member-routes.ts#L29)

AI usage:

- `GET /api/v1/organizations/:organizationId/ai-usage/status`
- `GET /api/v1/organizations/:organizationId/ai-usage/history`
- Verified in [organization-usage-routes.ts](/Users/Q460346/Documents/Projects/ideas/lem-api/src/modules/ai/routes/organization-usage-routes.ts#L25)

Activity signal:

- `GET /api/v1/activity?organization_id={orgId}&limit={n}`
- Verified in [activity-routes.ts](/Users/Q460346/Documents/Projects/ideas/lem-api/src/modules/activity/routes/activity-routes.ts#L16)

### Users and access

Available now:

- Current app user profile: `GET /api/v1/me`
- Current app session context: `GET /api/v1/session`
- `GET /api/v1/admin/users`
- Verified in [identity-routes.ts](/Users/Q460346/Documents/Projects/ideas/lem-api/src/modules/identity/routes/identity-routes.ts#L23)

Current contract:

- Query params:
  - `organization_id?`
  - `status?`
  - `q?`
  - `limit?`
- Response:
  - `items[]`
  - each item contains:
    - `user`
    - `profile`
    - `memberships.organizations[]`
    - `memberships.teams[]`
    - `roles[]`

Notes:

- This endpoint is platform-admin scoped and guarded by platform roles in `lem-api`
- `lem-admin` still enriches token usage and AI interaction counts from org AI usage history because the directory contract intentionally stays identity-focused

### Overview dashboard

Available now:

- organization inventory from `GET /api/v1/organizations`
- organization member counts from `GET /api/v1/organizations/:organizationId/members`
- org AI usage from `GET /api/v1/organizations/:organizationId/ai-usage/status`
- recent AI usage from `GET /api/v1/organizations/:organizationId/ai-usage/history`
- recent thinking/workflow activity from `GET /api/v1/activity`
- aggregated admin dashboard summary from `GET /api/v1/admin/overview`

Gap:

- No global token series endpoint exists
- No cross-org AI quality summary endpoint exists

Current overview contract:

- `summary.active_users_7d`
- `summary.active_organizations`
- `summary.ai_requests_24h`
- `summary.tokens_24h`
- `summary.ai_quality_score`
- `summary.workflow_success_rate`
- `token_series[]`
- `quality_breakdown[]`
- `alerts[]`

Recommended next contracts:

- `GET /api/v1/admin/token-usage/series?window=7d`
- `GET /api/v1/admin/ai-quality/summary`

These can later separate heavier analytics from the fast executive summary, but `lem-admin` no longer needs to fan out over every org just to render the landing dashboard.

### Workflows

Available now in `lem-api`:

- `GET /api/v1/workflows/:workflowRunId`
- `GET /api/v1/workflows/:workflowRunId/result`
- Verified in [workflow-routes.ts](/Users/Q460346/Documents/Projects/ideas/lem-api/src/modules/workflows/routes/workflow-routes.ts#L96)

Available now in `lem-workflow` internal service:

- `POST /internal/workflows`
- `GET /internal/workflows/:workflowRunId`
- `GET /internal/workflows/:workflowRunId/result`
- Verified in [workflow-routes.ts](/Users/Q460346/Documents/Projects/ideas/lem-workflow/src/modules/workflows/routes/workflow-routes.ts#L132)

Gap:

- No list endpoint for workflow runs
- No admin overview endpoint for failure rate, latency, retries, or stuck jobs

Recommended next contract:

- `GET /internal/workflows/runs`
- Filters:
  - `organization_id?`
  - `status?`
  - `workflow_type?`
  - `from?`
  - `to?`
  - `limit?`

### Thinking and prompts

Available now in `lem-thinking` internal service:

- thinking execution and result endpoints under `/internal/thinking/*`
- prompt snapshots via `GET /internal/thinking/snapshots/:requestId`
- AI quality summary via `GET /internal/thinking/admin/quality/summary`
- verified in [thinking-routes.ts](/Users/Q460346/Documents/Projects/ideas/lem-thinking/src/modules/thinking/routes/thinking-routes.ts#L329)

Gap:

- No prompt registry endpoint
- No prompt version list
- No org-level or agent-level prompt effectiveness endpoint
- No dedicated token usage series endpoint yet

Recommended next contracts:

- `GET /internal/thinking/admin/prompts`
- `GET /internal/thinking/admin/prompts/:promptId/versions`
- `GET /internal/thinking/admin/token-usage`

## 2. Contract decisions inside lem-admin

`lem-admin` now follows these rules:

- Use exact service paths where verified
- Do not invent `/admin/*` paths when no service exposes them
- Fall back to mock data only when a contract is missing or unavailable
- Document every missing admin contract explicitly so platform teams can add the right endpoint

## 3. Immediate backend work recommended

Implement these first in the LEM services:

1. `lem-thinking`: `GET /internal/thinking/admin/quality/summary`
2. `lem-thinking`: `GET /internal/thinking/admin/token-usage/series`
3. `lem-workflow`: `GET /internal/workflows/runs`
