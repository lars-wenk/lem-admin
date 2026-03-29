import { AdminRole, NavItem } from "@/lib/types";

const allRoles: AdminRole[] = [
  "platform_super_admin",
  "support_admin",
  "org_admin_viewer",
  "ai_governance_admin",
  "finance_billing_admin",
  "technical_operations_admin",
  "analytics_product_admin"
];

export const navigation: NavItem[] = [
  {
    id: "overview",
    label: "Overview",
    href: "/",
    description: "Executive platform health, growth, and risk view",
    roles: allRoles
  },
  {
    id: "organizations",
    label: "Organizations",
    href: "/organizations",
    description: "Org health, usage, seats, and configuration",
    roles: allRoles
  },
  {
    id: "users",
    label: "Users & Access",
    href: "/users",
    description: "User activity, roles, sessions, and access review",
    roles: allRoles
  },
  {
    id: "health",
    label: "System Health",
    href: "/health",
    description: "Cross-service status across the LEM platform",
    roles: ["platform_super_admin", "support_admin", "technical_operations_admin"]
  },
  {
    id: "ai-quality",
    label: "AI Quality",
    href: "/ai-quality",
    description: "Feedback, agent quality, and failure signals",
    roles: ["platform_super_admin", "ai_governance_admin", "analytics_product_admin", "support_admin"]
  },
  {
    id: "cost",
    label: "Token & Cost",
    href: "/cost",
    description: "Token consumption, model usage, and estimated spend",
    roles: ["platform_super_admin", "finance_billing_admin", "analytics_product_admin", "ai_governance_admin"]
  },
  {
    id: "prompts",
    label: "Prompt Governance",
    href: "/prompts",
    description: "Prompt versions, overrides, and rollback controls",
    roles: ["platform_super_admin", "ai_governance_admin"]
  },
  {
    id: "haystack",
    label: "Haystack",
    href: "/haystack",
    description: "Learning pipelines, indexing jobs, and retrieval health",
    roles: ["platform_super_admin", "ai_governance_admin", "technical_operations_admin", "support_admin"]
  },
  {
    id: "qdrant",
    label: "Qdrant",
    href: "/qdrant",
    description: "Vector storage, collections, nodes, and capacity",
    roles: ["platform_super_admin", "technical_operations_admin", "ai_governance_admin"]
  },
  {
    id: "sources",
    label: "Sources",
    href: "/sources",
    description: "Source inventory, indexing state, and retrieval reliability",
    roles: ["platform_super_admin", "support_admin", "ai_governance_admin", "technical_operations_admin"]
  },
  {
    id: "learning-datasets",
    label: "Learning Datasets",
    href: "/learning-datasets",
    description: "Curated snippet and template datasets, indexing state, sync health, and usage readiness",
    roles: ["platform_super_admin", "support_admin", "ai_governance_admin", "technical_operations_admin", "analytics_product_admin"]
  },
  {
    id: "workflows",
    label: "Workflows",
    href: "/workflows",
    description: "Automation runs, orchestration state, retries, and queue health",
    roles: ["platform_super_admin", "support_admin", "technical_operations_admin", "ai_governance_admin"]
  },
  {
    id: "audit",
    label: "Audit & Activity",
    href: "/audit",
    description: "Admin actions, prompt changes, and governance trail",
    roles: ["platform_super_admin", "support_admin", "ai_governance_admin", "finance_billing_admin"]
  },
  {
    id: "billing",
    label: "Billing",
    href: "/billing",
    description: "Plans, invoices, usage attribution, and readiness",
    roles: ["platform_super_admin", "finance_billing_admin"],
    badge: "Later"
  },
  {
    id: "settings",
    label: "Settings",
    href: "/settings",
    description: "Platform policies, environments, and integration settings",
    roles: ["platform_super_admin", "technical_operations_admin", "ai_governance_admin"]
  },
  {
    id: "support",
    label: "Support Tools",
    href: "/support",
    description: "Troubleshooting workflows and operator tooling",
    roles: ["platform_super_admin", "support_admin", "technical_operations_admin"]
  }
];
