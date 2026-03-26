export type AdminScope = "platform" | "organization";

export type AdminRole =
  | "platform_super_admin"
  | "support_admin"
  | "org_admin_viewer"
  | "ai_governance_admin"
  | "finance_billing_admin"
  | "technical_operations_admin"
  | "analytics_product_admin";

export type AppModuleId =
  | "overview"
  | "organizations"
  | "users"
  | "health"
  | "ai-quality"
  | "cost"
  | "prompts"
  | "haystack"
  | "qdrant"
  | "sources"
  | "workflows"
  | "audit"
  | "billing"
  | "settings"
  | "support";

export interface NavItem {
  id: AppModuleId;
  label: string;
  href: string;
  description: string;
  roles: AdminRole[];
  badge?: string;
}

export interface AdminIdentity {
  id: string;
  email: string;
  displayName: string;
  roles: AdminRole[];
  orgScopes: string[];
}

export interface MetricCard {
  id: string;
  label: string;
  value: string;
  delta?: string;
  tone?: "default" | "good" | "warn" | "danger";
}

export interface ChartPoint {
  label: string;
  value: number;
}

export interface AlertItem {
  id: string;
  title: string;
  severity: "critical" | "high" | "medium" | "low";
  source: string;
  status: "open" | "acknowledged" | "resolved";
  updatedAt: string;
}

export interface OrganizationRecord {
  id: string;
  name: string;
  slug: string;
  status: "active" | "trial" | "suspended";
  createdAt: string;
  users: number;
  workspaces: number;
  canvases: number;
  sources: number;
  storageGb: number;
  monthlyTokens: number;
  aiScore: number;
  workflowSuccessRate: number;
  featureFlags: string[];
}

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  status: "active" | "invited" | "disabled";
  organizations: string[];
  roles: string[];
  lastActiveAt: string;
  monthlyTokens: number;
  aiInteractions: number;
}

export interface ServiceHealthRecord {
  id: string;
  name: string;
  domain: string;
  status: "healthy" | "degraded" | "down";
  uptime: string;
  latencyMs: number;
  errorRate: string;
  version: string;
}

export interface PromptRecord {
  id: string;
  name: string;
  category: string;
  activeVersion: string;
  owner: string;
  updatedAt: string;
  scope: "global" | "organization";
  status: "active" | "draft" | "archived";
}

export interface AuditLogRecord {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  entity: string;
  scope: string;
  outcome: "success" | "failure";
}

export interface OverviewPayload {
  metrics: MetricCard[];
  tokenUsage: ChartPoint[];
  aiQuality: ChartPoint[];
  alerts: AlertItem[];
  services: ServiceHealthRecord[];
  organizations: OrganizationRecord[];
}
