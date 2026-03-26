import { DataTable } from "@/components/data-table";
import { AccessGate } from "@/components/access-gate";
import { PageHeader } from "@/components/page-header";
import { StatusPill } from "@/components/status-pill";
import { getOrganizations } from "@/lib/admin-service";

export default async function OrganizationsPage() {
  const organizations = await getOrganizations();

  return (
    <AccessGate
      roles={[
        "platform_super_admin",
        "support_admin",
        "org_admin_viewer",
        "ai_governance_admin",
        "finance_billing_admin",
        "technical_operations_admin",
        "analytics_product_admin"
      ]}
    >
      <div className="stack">
        <PageHeader
          kicker="Organization management"
          title="Organization portfolio with usage, AI, storage, and configuration signals"
          description="Platform-wide org oversight with the fields operators need most: lifecycle status, seats, workspaces, source footprint, tokens, AI quality, workflow stability, and feature flags."
        />
        <DataTable
          title="Organizations"
          description="Search, filter, and drill into org-specific usage, governance, and support views."
          records={organizations}
          hrefBase="/organizations"
          columns={[
            { key: "name", header: "Organization", render: (org) => org.name },
            { key: "status", header: "Status", render: (org) => <StatusPill label={org.status} tone={org.status} /> },
            { key: "users", header: "Users", render: (org) => org.users },
            { key: "sources", header: "Sources", render: (org) => org.sources.toLocaleString() },
            { key: "storage", header: "Storage", render: (org) => `${org.storageGb.toFixed(1)} GB` },
            { key: "tokens", header: "Monthly tokens", render: (org) => org.monthlyTokens.toLocaleString() },
            { key: "flags", header: "Feature flags", render: (org) => org.featureFlags.join(", ") }
          ]}
        />
      </div>
    </AccessGate>
  );
}
