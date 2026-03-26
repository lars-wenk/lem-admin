# lem-admin domain model

## Design principles

- Every entity exists to support a concrete admin decision
- Each field has a declared source of truth
- Cross-service joins belong in the admin aggregation layer
- Org scope and platform scope are first-class concepts

## Core entities

### AdminUser

Purpose:

- Internal operator identity for `lem-admin`

Key fields:

- `id`
- `email`
- `displayName`
- `keycloakSubject`
- `roles[]`
- `orgScopes[]`
- `lastLoginAt`

Relationships:

- Has many `UserRoleAssignment`
- Performs many `AuditLogEntry`

Source of truth:

- Keycloak for identity
- Admin aggregation layer for effective role mapping

### Organization

Purpose:

- Tenant-level governance, activity, and billing anchor

Key fields:

- `id`
- `name`
- `slug`
- `status`
- `createdAt`
- `featureFlags[]`
- `billingAccountId`

Relationships:

- Has many `PlatformUser`
- Has many `SourceRecord`
- Has many `WorkflowRun`
- Has many `TokenUsageRecord`

Source of truth:

- `lem-platform`

### PlatformUser

Purpose:

- End-user identity plus product activity lens

Key fields:

- `id`
- `email`
- `displayName`
- `status`
- `lastActiveAt`
- `orgIds[]`
- `keycloakSubject`

Relationships:

- Belongs to many `Organization`
- Has many `TokenUsageRecord`
- Has many `RetrievalEvent`

Source of truth:

- Keycloak for auth identity
- `lem-api` and platform activity stores for product activity

### UserRoleAssignment

Purpose:

- Concrete mapping between identity, scope, and permission

Key fields:

- `id`
- `subjectType`
- `subjectId`
- `role`
- `scopeType`
- `scopeId`
- `grantedBy`
- `grantedAt`

Relationships:

- Belongs to `AdminUser` or `PlatformUser`
- References `Organization` optionally

Source of truth:

- Keycloak roles/groups plus admin role mapping layer

### PromptDefinition

Purpose:

- Stable prompt identity across versions and scopes

Key fields:

- `id`
- `name`
- `category`
- `ownerTeam`
- `scopeType`
- `scopeId`
- `status`
- `activeVersionId`

Relationships:

- Has many `PromptVersion`
- May be linked to `AgentDefinition`

Source of truth:

- `lem-thinking` or dedicated prompt config store

### PromptVersion

Purpose:

- Immutable prompt revision for auditability and rollback

Key fields:

- `id`
- `promptDefinitionId`
- `version`
- `contentHash`
- `changeReason`
- `createdBy`
- `createdAt`
- `rolloutState`

Relationships:

- Belongs to `PromptDefinition`
- Has many `AuditLogEntry`

Source of truth:

- Prompt governance store in `lem-thinking` or shared config service

### AgentDefinition

Purpose:

- Logical agent identity and routing target

Key fields:

- `id`
- `name`
- `domain`
- `status`
- `ownerTeam`

Relationships:

- Has one or many `AgentConfig`
- Uses many `PromptDefinition`

Source of truth:

- `lem-thinking`

### AgentConfig

Purpose:

- Runtime configuration for a specific agent

Key fields:

- `id`
- `agentId`
- `model`
- `temperature`
- `toolPolicy`
- `retrievalPolicy`
- `scopeType`
- `scopeId`

Relationships:

- Belongs to `AgentDefinition`
- References `PromptDefinition`

Source of truth:

- `lem-thinking`

### AIQualityMetric

Purpose:

- Normalized quality telemetry for AI output

Key fields:

- `id`
- `timestamp`
- `orgId`
- `agentId`
- `promptVersionId`
- `model`
- `metricType`
- `metricValue`

Relationships:

- References `Organization`, `AgentDefinition`, `PromptVersion`

Source of truth:

- `lem-thinking` analytics pipeline

### TokenUsageRecord

Purpose:

- Usage and cost attribution building block

Key fields:

- `id`
- `timestamp`
- `orgId`
- `userId`
- `appId`
- `feature`
- `agentId`
- `model`
- `promptTokens`
- `completionTokens`
- `totalTokens`

Relationships:

- References `Organization`, `PlatformUser`, `AgentDefinition`

Source of truth:

- AI usage event stream from `lem-thinking`

### CostRecord

Purpose:

- Estimated or settled monetary attribution

Key fields:

- `id`
- `usageRecordId`
- `provider`
- `currency`
- `estimatedAmount`
- `settledAmount`
- `status`

Relationships:

- Belongs to `TokenUsageRecord`

Source of truth:

- Cost pipeline in admin aggregation layer now, billing system later

### SourceRecord

Purpose:

- Source inventory and retrieval anchor

Key fields:

- `id`
- `orgId`
- `canvasId`
- `type`
- `status`
- `freshnessState`
- `trustState`
- `createdAt`
- `deletedAt`

Relationships:

- Has many `IndexingJob`
- Has many `RetrievalEvent`

Source of truth:

- `lem-api` or source management service

### IndexingJob

Purpose:

- One ingestion or reindex execution

Key fields:

- `id`
- `sourceId`
- `pipelineId`
- `status`
- `startedAt`
- `finishedAt`
- `chunkCount`
- `errorCode`

Relationships:

- Belongs to `SourceRecord`
- References `HaystackPipelineRecord`

Source of truth:

- Haystack admin/job store

### RetrievalEvent

Purpose:

- Retrieval execution and citation measurement

Key fields:

- `id`
- `timestamp`
- `orgId`
- `sourceId`
- `agentId`
- `queryLatencyMs`
- `citationUsed`
- `relevanceScore`

Relationships:

- References `SourceRecord`, `AgentDefinition`, `Organization`

Source of truth:

- Retrieval telemetry from `lem-thinking` and Haystack

### HaystackPipelineRecord

Purpose:

- Admin lens over ingestion and retrieval pipelines

Key fields:

- `id`
- `name`
- `pipelineType`
- `status`
- `queueDepth`
- `failureRate`
- `lastRunAt`

Relationships:

- Has many `IndexingJob`

Source of truth:

- Haystack admin APIs

### QdrantCollectionRecord

Purpose:

- Vector collection operational visibility

Key fields:

- `id`
- `name`
- `orgId`
- `vectorCount`
- `diskUsageBytes`
- `replicaCount`
- `shardCount`
- `status`

Relationships:

- May map to `Organization` and `SourceRecord`

Source of truth:

- Qdrant APIs

### QdrantNodeRecord

Purpose:

- Cluster and node operational health

Key fields:

- `id`
- `nodeName`
- `status`
- `memoryUsageBytes`
- `diskUsageBytes`
- `latencyMs`
- `replicationState`

Relationships:

- Has many `QdrantCollectionRecord`

Source of truth:

- Qdrant cluster metrics and APIs

### WorkflowRun

Purpose:

- One workflow or automation execution

Key fields:

- `id`
- `workflowName`
- `triggerType`
- `status`
- `orgId`
- `startedAt`
- `finishedAt`
- `durationMs`
- `retryCount`

Relationships:

- References `Organization`
- Has many `AutomationEvent`

Source of truth:

- `lem-workflow`

### AutomationEvent

Purpose:

- Trigger and step-level execution evidence

Key fields:

- `id`
- `workflowRunId`
- `eventType`
- `status`
- `timestamp`
- `payloadRef`

Relationships:

- Belongs to `WorkflowRun`

Source of truth:

- `lem-workflow`

### BillingAccount

Purpose:

- Future billing owner for org-level charging

Key fields:

- `id`
- `orgId`
- `plan`
- `status`
- `currency`
- `invoiceEmail`

Relationships:

- Belongs to `Organization`
- Has many future invoice and payment entities

Source of truth:

- Future billing service

### AuditLogEntry

Purpose:

- Governance and trust record for actions and changes

Key fields:

- `id`
- `timestamp`
- `actorType`
- `actorId`
- `action`
- `entityType`
- `entityId`
- `scopeType`
- `scopeId`
- `beforeRef`
- `afterRef`
- `outcome`

Relationships:

- References nearly every privileged entity type

Source of truth:

- Admin aggregation audit stream

### SystemHealthSnapshot

Purpose:

- Time-bounded operational status of a service or dependency

Key fields:

- `id`
- `service`
- `environment`
- `status`
- `latencyMs`
- `errorRate`
- `uptimePct`
- `recordedAt`

Relationships:

- References service inventory

Source of truth:

- Observability pipeline and service health endpoints
