import {
  AlertItem,
  AuditLogRecord,
  OrganizationRecord,
  OverviewPayload,
  PromptRecord,
  ServiceHealthRecord,
  UserRecord
} from "@/lib/types";

export const mockOrganizations: OrganizationRecord[] = [
  {
    id: "org_acme",
    name: "Acme Ventures",
    slug: "acme-ventures",
    status: "active",
    createdAt: "2025-11-06",
    users: 86,
    workspaces: 14,
    canvases: 97,
    sources: 1342,
    storageGb: 184.2,
    monthlyTokens: 14200000,
    aiScore: 4.4,
    workflowSuccessRate: 98.6,
    featureFlags: ["advanced_agents", "source_connectors", "roadmap_beta"]
  },
  {
    id: "org_northstar",
    name: "Northstar Health",
    slug: "northstar-health",
    status: "active",
    createdAt: "2025-07-18",
    users: 124,
    workspaces: 19,
    canvases: 151,
    sources: 2588,
    storageGb: 301.7,
    monthlyTokens: 21900000,
    aiScore: 4.1,
    workflowSuccessRate: 95.4,
    featureFlags: ["governed_prompts", "quality_feedback"]
  },
  {
    id: "org_solace",
    name: "Solace Studio",
    slug: "solace-studio",
    status: "trial",
    createdAt: "2026-02-02",
    users: 21,
    workspaces: 5,
    canvases: 18,
    sources: 226,
    storageGb: 28.5,
    monthlyTokens: 2100000,
    aiScore: 4.6,
    workflowSuccessRate: 99.2,
    featureFlags: ["agents_v2"]
  }
];

export const mockUsers: UserRecord[] = [
  {
    id: "user_anna",
    name: "Anna Keller",
    email: "anna.keller@acme.example",
    status: "active",
    organizations: ["Acme Ventures"],
    roles: ["Org Owner", "Workspace Admin"],
    lastActiveAt: "2026-03-26T07:42:00Z",
    monthlyTokens: 1820000,
    aiInteractions: 482
  },
  {
    id: "user_jonas",
    name: "Jonas Meier",
    email: "jonas.meier@northstar.example",
    status: "active",
    organizations: ["Northstar Health"],
    roles: ["Editor"],
    lastActiveAt: "2026-03-26T06:55:00Z",
    monthlyTokens: 910000,
    aiInteractions: 214
  },
  {
    id: "user_zoe",
    name: "Zoe Wang",
    email: "zoe.wang@solace.example",
    status: "invited",
    organizations: ["Solace Studio"],
    roles: ["Viewer"],
    lastActiveAt: "2026-03-24T14:10:00Z",
    monthlyTokens: 0,
    aiInteractions: 0
  }
];

export const mockServices: ServiceHealthRecord[] = [
  { id: "lem-app", name: "lem-app", domain: "product", status: "healthy", uptime: "99.98%", latencyMs: 184, errorRate: "0.18%", version: "2026.03.24-2" },
  { id: "lem-api", name: "lem-api", domain: "core api", status: "healthy", uptime: "99.99%", latencyMs: 96, errorRate: "0.09%", version: "2026.03.25-1" },
  { id: "lem-thinking", name: "lem-thinking", domain: "ai runtime", status: "degraded", uptime: "99.24%", latencyMs: 442, errorRate: "1.92%", version: "2026.03.23-4" },
  { id: "lem-workflow", name: "lem-workflow", domain: "automation", status: "healthy", uptime: "99.93%", latencyMs: 138, errorRate: "0.33%", version: "2026.03.20-5" },
  { id: "lem-platform", name: "lem-platform", domain: "shared services", status: "healthy", uptime: "99.95%", latencyMs: 118, errorRate: "0.12%", version: "2026.03.24-3" },
  { id: "lem-collab", name: "lem-collab", domain: "realtime", status: "healthy", uptime: "99.91%", latencyMs: 74, errorRate: "0.27%", version: "2026.03.22-7" },
  { id: "keycloak", name: "Keycloak", domain: "identity", status: "healthy", uptime: "99.99%", latencyMs: 64, errorRate: "0.03%", version: "26.1.2" },
  { id: "haystack", name: "Haystack", domain: "retrieval", status: "degraded", uptime: "98.70%", latencyMs: 526, errorRate: "2.80%", version: "2026.03.18-2" },
  { id: "qdrant", name: "Qdrant", domain: "vector", status: "healthy", uptime: "99.96%", latencyMs: 48, errorRate: "0.05%", version: "1.13.4" }
];

export const mockAlerts: AlertItem[] = [
  {
    id: "alert-1",
    title: "Haystack indexing backlog exceeded SLA",
    severity: "high",
    source: "Haystack",
    status: "open",
    updatedAt: "2026-03-26T07:36:00Z"
  },
  {
    id: "alert-2",
    title: "Prompt rollout mismatch across two agent pools",
    severity: "medium",
    source: "Prompt Governance",
    status: "acknowledged",
    updatedAt: "2026-03-26T06:50:00Z"
  },
  {
    id: "alert-3",
    title: "Token spike for roadmap generation workflow",
    severity: "medium",
    source: "Cost Observability",
    status: "open",
    updatedAt: "2026-03-26T05:40:00Z"
  }
];

export const mockPrompts: PromptRecord[] = [
  {
    id: "prompt_system_planner",
    name: "System Planner",
    category: "system",
    activeVersion: "v12",
    owner: "AI Governance",
    updatedAt: "2026-03-22T10:11:00Z",
    scope: "global",
    status: "active"
  },
  {
    id: "prompt_rag_summary",
    name: "RAG Summary",
    category: "source/RAG",
    activeVersion: "v6",
    owner: "AI Governance",
    updatedAt: "2026-03-24T14:42:00Z",
    scope: "organization",
    status: "active"
  },
  {
    id: "prompt_workflow_triage",
    name: "Workflow Triage",
    category: "orchestration",
    activeVersion: "v3",
    owner: "Platform Ops",
    updatedAt: "2026-03-18T07:28:00Z",
    scope: "global",
    status: "draft"
  }
];

export const mockAuditLogs: AuditLogRecord[] = [
  {
    id: "audit-1",
    timestamp: "2026-03-26T07:21:00Z",
    actor: "marie@lem.internal",
    action: "prompt.version.promoted",
    entity: "System Planner v12",
    scope: "platform",
    outcome: "success"
  },
  {
    id: "audit-2",
    timestamp: "2026-03-26T06:47:00Z",
    actor: "samir@lem.internal",
    action: "organization.feature_flag.updated",
    entity: "Northstar Health",
    scope: "org_northstar",
    outcome: "success"
  },
  {
    id: "audit-3",
    timestamp: "2026-03-26T05:55:00Z",
    actor: "ops-bot",
    action: "workflow.retry.exhausted",
    entity: "source-ingestion-pipeline",
    scope: "platform",
    outcome: "failure"
  }
];

export const mockOverview: OverviewPayload = {
  metrics: [
    { id: "active-users", label: "Active users (7d)", value: "14,284", delta: "+8.2%", tone: "good" },
    { id: "active-orgs", label: "Active orgs", value: "238", delta: "+6 new this month", tone: "good" },
    { id: "requests", label: "AI requests (24h)", value: "1.84M", delta: "+12.7%", tone: "default" },
    { id: "tokens", label: "Tokens (24h)", value: "482M", delta: "+18.4%", tone: "warn" },
    { id: "ai-score", label: "AI quality score", value: "4.2 / 5", delta: "-0.2 vs last week", tone: "warn" },
    { id: "workflow-health", label: "Workflow success", value: "97.8%", delta: "-1.1%", tone: "warn" }
  ],
  tokenUsage: [
    { label: "Mon", value: 61 },
    { label: "Tue", value: 64 },
    { label: "Wed", value: 69 },
    { label: "Thu", value: 73 },
    { label: "Fri", value: 72 },
    { label: "Sat", value: 68 },
    { label: "Sun", value: 75 }
  ],
  aiQuality: [
    { label: "Helpful", value: 84 },
    { label: "Unhelpful", value: 9 },
    { label: "Escalated", value: 4 },
    { label: "Hallucination flags", value: 3 }
  ],
  alerts: mockAlerts,
  services: mockServices,
  organizations: mockOrganizations
};
