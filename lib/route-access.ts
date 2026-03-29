import { AppModuleId, AdminRole } from "@/lib/types";

export const routeRoleMap: Record<AppModuleId, AdminRole[]> = {
  overview: [
    "platform_super_admin",
    "support_admin",
    "org_admin_viewer",
    "ai_governance_admin",
    "finance_billing_admin",
    "technical_operations_admin",
    "analytics_product_admin"
  ],
  organizations: [
    "platform_super_admin",
    "support_admin",
    "org_admin_viewer",
    "ai_governance_admin",
    "finance_billing_admin",
    "technical_operations_admin",
    "analytics_product_admin"
  ],
  users: [
    "platform_super_admin",
    "support_admin",
    "org_admin_viewer",
    "ai_governance_admin",
    "finance_billing_admin",
    "technical_operations_admin",
    "analytics_product_admin"
  ],
  health: ["platform_super_admin", "support_admin", "technical_operations_admin"],
  "ai-quality": ["platform_super_admin", "ai_governance_admin", "analytics_product_admin", "support_admin"],
  cost: ["platform_super_admin", "finance_billing_admin", "analytics_product_admin", "ai_governance_admin"],
  prompts: ["platform_super_admin", "ai_governance_admin"],
  haystack: ["platform_super_admin", "ai_governance_admin", "technical_operations_admin", "support_admin"],
  qdrant: ["platform_super_admin", "technical_operations_admin", "ai_governance_admin"],
  sources: ["platform_super_admin", "support_admin", "ai_governance_admin", "technical_operations_admin"],
  "learning-datasets": ["platform_super_admin", "support_admin", "ai_governance_admin", "technical_operations_admin", "analytics_product_admin"],
  workflows: ["platform_super_admin", "support_admin", "technical_operations_admin", "ai_governance_admin"],
  audit: ["platform_super_admin", "support_admin", "ai_governance_admin", "finance_billing_admin"],
  billing: ["platform_super_admin", "finance_billing_admin"],
  settings: ["platform_super_admin", "technical_operations_admin", "ai_governance_admin"],
  support: ["platform_super_admin", "support_admin", "technical_operations_admin"]
};
