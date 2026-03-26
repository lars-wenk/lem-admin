# lem-admin platform architecture

## 1. Product definition

`lem-admin` is the internal control tower for the complete LEM ecosystem. It is not a workspace product and it is not a customer-facing backoffice. It is the admin-facing source of truth for governance, observability, operational troubleshooting, and high-trust configuration across:

- `lem-app`
- `lem-api`
- `lem-thinking`
- `lem-workflow`
- `lem-platform`
- `lem-collab`

Its primary operating personas are:

- Platform super admin
- Support admin
- Org admin viewer
- AI governance admin
- Finance and billing admin
- Technical operations admin
- Analytics and product admin

The product principle is simple: one coherent control surface, multiple permission-scoped views, no duplicate business logic.

## 2. Core admin product concept

`lem-admin` is defined as:

- A standalone internal application
- The governance and observability control plane for the LEM platform
- The canonical admin interface for organizations, users, prompts, AI policy, operations, and analytics
- A platform-wide aggregation layer rather than a replacement for domain services

Non-goals:

- It is not a user workspace
- It should not embed end-user collaboration flows from `lem-app`
- It should not become a dumping ground for disconnected dashboards

## 3. Information architecture

Primary navigation groups:

1. Overview
2. Organizations
3. Users & Access
4. System Health
5. AI Quality
6. Token & Cost
7. Prompt Governance
8. Haystack
9. Qdrant
10. Sources
11. Workflows
12. Audit & Activity
13. Billing
14. Settings
15. Support Tools

Navigation rules:

- Left navigation is stable and role-aware
- Top bar provides global search, environment, alerts, and operator identity
- Each area supports dashboard summary + detail tables + drilldown pages
- Charts exist only where they answer an operational question
- Critical risk signals always surface before lower-priority detail

## 4. Authentication and access control

### 4.1 Keycloak strategy

Authentication must flow through Keycloak using OIDC authorization code flow with PKCE.

Login flow:

1. User lands on `lem-admin`
2. Unauthenticated requests redirect to Keycloak
3. Keycloak authenticates and returns an ID token, access token, and refresh token
4. Admin session is established server-side
5. Tokens are stored in secure, httpOnly cookies or encrypted server session storage

Logout flow:

1. Local admin session is invalidated
2. Keycloak end-session endpoint is called
3. Browser returns to the admin login screen

Session behavior:

- Short-lived access token
- Longer-lived refresh token
- Silent server-side refresh before access token expiry
- Forced re-authentication when refresh fails or key claims change

### 4.2 RBAC model

Source of authority:

- Keycloak realm roles for platform-wide rights
- Keycloak groups or claims for scoped org assignments
- Optional service-enriched claims for derived permissions

Rights boundaries:

- Platform-wide admin rights: full cross-tenant visibility
- Org-scoped admin rights: limited to assigned organizations
- Read-only rights: metrics and entity inspection only
- Edit rights: config, prompt, or policy mutation

Recommended Keycloak role mapping:

- `lem_admin_platform_super_admin`
- `lem_admin_support_admin`
- `lem_admin_org_admin_viewer`
- `lem_admin_ai_governance_admin`
- `lem_admin_finance_billing_admin`
- `lem_admin_technical_operations_admin`
- `lem_admin_analytics_product_admin`

Permission guard strategy:

- Route-level guard for module visibility
- Server-side query guard for data access
- Field-level masking for sensitive values such as costs, PII, or raw prompts where needed
- Action guard for write operations

API-to-API auth strategy:

- `lem-admin` backend uses service account or token exchange to call internal LEM services
- Use audience-restricted access tokens per downstream service
- Never forward browser tokens directly to internal admin dependencies unless explicitly required

## 5. Module design

### 5.1 Overview dashboard

This page must answer:

- Is the platform healthy
- Are users and orgs active
- Is AI quality acceptable
- Are costs under control
- Are retrieval systems healthy
- Are workflows operating normally
- Are there anomalies or incidents

Priority widgets:

- Active users
- Active organizations
- Total requests
- Token usage
- AI quality score
- Workflow health
- Ingestion health
- System alerts
- Qdrant storage state
- Haystack indexing state
- Recent incidents
- Risk hotspots

### 5.2 Organizations

Key use cases:

- Search and filter orgs
- Inspect org health, usage, AI quality, source footprint, workflow stability, feature flags
- Prepare for future billing and entitlement views

Org detail sections:

- Metadata and status
- Usage summary
- Workspace and canvas counts
- Source and storage footprint
- AI metrics
- Workflow metrics
- Prompt overrides
- Users and roles

### 5.3 Users and access

Key use cases:

- User search and filter
- Activity inspection
- Role and org assignment review
- AI usage review
- Support investigation

Future-safe extension:

- Secure impersonation only with strict approval and audit

### 5.4 AI quality and feedback

Key measures:

- Helpful / unhelpful ratings
- Hallucination flags
- Acceptance and rejection rates
- Citation success
- Prompt revision impact
- Agent comparison
- Org comparison
- Model comparison

### 5.5 Token, model, and cost observability

Required breakdowns:

- Daily / weekly / monthly
- Per org
- Per user
- Per app
- Per feature
- Per model
- Per provider
- Per agent

### 5.6 Prompt and agent governance

MVP:

- Prompt list
- Active version visibility
- Owner visibility
- Scope visibility
- Audit events

Later:

- Version compare
- Draft / approve / promote workflow
- Impact analysis
- Rollback
- Test harness
- Org override precedence graph

### 5.7 Haystack / Qdrant / Sources / Workflows / Health / Audit / Billing / Settings / Support

These modules remain distinct because each serves different operator decisions. They still share common filters, entity links, environment awareness, and RBAC enforcement.

## 6. Domain ownership and source-of-truth model

The key design principle is not to centralize all business logic inside `lem-admin`.

Recommended ownership:

- `lem-platform`: organization metadata, feature flags, shared entitlements
- `lem-api`: user-domain activity, core product entities, usage events
- `lem-thinking`: AI requests, prompt execution metadata, agent traces, feedback
- `lem-workflow`: workflow runs, queues, automation events, retries
- `lem-collab`: realtime and collaboration health/activity
- Haystack service: pipeline jobs, indexing and retrieval health
- Qdrant: cluster and collection operational metadata
- Keycloak: identity, sessions, admin roles, group claims
- `lem-admin` aggregation API: joins, normalizes, caches, authorizes, and shapes data for admin consumption

## 7. Backend and integration architecture

Recommended topology:

- Frontend: Next.js app router admin application
- Admin BFF: server routes inside Next.js for Phase 1
- Future admin aggregation service: carve out when cross-service joins, caching, and workload justify separation

Aggregation should happen in one place:

- Normalize data schemas from domain services
- Enforce admin-specific RBAC
- Apply org scoping
- Add caching and health fallbacks
- Produce stable admin-facing contracts

Do not:

- Reimplement domain service business rules in the browser
- Let every page call every internal service directly

### 7.1 Integration areas

- Auth/session integration with Keycloak
- Organization and feature management from `lem-platform`
- User and activity data from `lem-api`
- AI quality, prompts, agents, token usage from `lem-thinking`
- Workflow and orchestration telemetry from `lem-workflow`
- System health from service health endpoints and observability feeds
- Haystack pipeline and retrieval status from Haystack admin endpoints
- Qdrant metrics and collection metadata from Qdrant APIs
- Audit stream assembled from admin actions and subscribed domain events
- Billing reserved for later

## 8. Frontend architecture

Recommended app structure:

- `app/`: routes and API endpoints
- `components/`: admin shell, cards, tables, charts, guards
- `lib/`: data contracts, auth, service clients, RBAC utilities
- `docs/architecture/`: platform blueprint and domain model

Frontend decisions:

- Server-first pages for RBAC-safe loading
- Shared shell across all modules
- Consistent table + drilldown pattern
- Role-aware nav filtering
- Replace mock providers with live service clients without changing page contracts

## 9. Security and governance requirements

- Least privilege by default
- Platform-wide and org-scoped rights explicitly separated
- Sensitive write actions are privileged and audited
- Prompt changes are privileged actions
- Finance and cost data are access-controlled
- Environment context is always visible
- Sensitive logs and raw payloads are masked where needed
- Read-only mirrors are preferred over broad mutation rights

## 10. Operational analytics requirements

Must measure and surface:

- Active orgs
- Active users
- Retention and adoption signals
- AI request success and failure
- Prompt version usage
- Token spikes
- Workflow failures
- Source indexing failures
- Vector storage growth
- Latency anomalies
- Error hotspots by app/module

These measures serve:

- Product
- Operations
- AI governance
- Support
- Platform engineering
- Finance later

## 11. Edge cases and recommended handling

### Inconsistent data between services

- Use explicit source-of-truth priority per field
- Mark records as `partial` or `stale` when joins disagree
- Show data freshness timestamps in drilldowns

### Partial outage of Haystack or Qdrant

- Degrade module gracefully
- Keep platform shell available
- Surface warning state with last successful snapshot

### Delayed token reporting

- Mark usage as delayed
- Separate realtime estimate from settled usage

### Prompt changed but not propagated

- Track active version per runtime target
- Raise rollout mismatch alert

### Keycloak role mismatch

- Deny privileged actions
- Log auth inconsistency
- Surface support diagnostic

### Deleted user still present in app data

- Preserve tombstone state
- Show identity mismatch warning
- Avoid hard failures in tables

### Workflow runs with incomplete audit trail

- Mark missing links explicitly
- Preserve original execution event ID

### Multiple sources of truth

- Do not hide ambiguity
- Document ownership in schema and UI

### High-cardinality logs and metrics

- Pre-aggregate for dashboards
- Use sampled drilldown traces

### Billing not live yet

- Keep placeholder module
- Avoid leaking provisional finance logic into operational views

### Admin overload due to too much data

- Use summary cards + alert-driven drilldowns
- Default to top risks, not full telemetry walls

## 12. Phased delivery plan

### Phase 1

- Keycloak login integration
- Admin shell + role-aware navigation
- Overview dashboard
- Organizations list and detail
- Users and access list and detail
- Basic system health
- Token usage overview
- Prompt governance inventory
- AI quality overview
- Haystack and Qdrant high-level overviews

### Phase 2

- Org drilldown maturity
- Audit and activity center
- Workflow and orchestration visibility
- Source and indexing observability
- Rich prompt governance
- AI quality deep dives
- Search and support workflows

### Phase 3

- Billing and payment flows
- Cross-service tracing
- Cost attribution maturity
- Anomaly detection
- Policy automation
- Secure remediation actions

## 13. Keep simple now

- Mock-backed admin BFF contracts
- Role-aware shell
- Core module pages with coherent IA
- Stable domain types and route structure
- Read-only KPI and inventory surfaces
- Prompt inventory instead of full editor
- Health snapshot instead of full tracing
- Cost estimates instead of billing ledger

## 14. Prepare for later

- Dedicated aggregation service
- Prompt approvals and policy workflows
- Full Keycloak admin and session introspection
- Cross-service trace pivots
- Billing ledger and payment connectors
- Org entitlement engine
- Experiment analysis and model comparison
- Anomaly detection and governance automation
- Secure operator actions with step-up confirmation
