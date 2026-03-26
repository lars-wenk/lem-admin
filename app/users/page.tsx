import { DataTable } from "@/components/data-table";
import { AccessGate } from "@/components/access-gate";
import { PageHeader } from "@/components/page-header";
import { StatusPill } from "@/components/status-pill";
import { getUsers } from "@/lib/admin-service";

export default async function UsersPage() {
  const users = await getUsers();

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
          kicker="Users and access"
          title="Users, roles, activity, and support visibility"
          description="This area consolidates platform user data with Keycloak identity assignments, org membership, activity patterns, and AI usage so support and governance teams can troubleshoot safely."
        />
        <DataTable
          title="Platform users"
          description="Searchable table prepared for org filters, Keycloak session traces, and support investigation flows."
          records={users}
          hrefBase="/users"
          columns={[
            { key: "name", header: "User", render: (user) => `${user.name} (${user.email})` },
            { key: "status", header: "Status", render: (user) => <StatusPill label={user.status} tone={user.status === "disabled" ? "suspended" : user.status === "invited" ? "trial" : "active"} /> },
            { key: "orgs", header: "Organizations", render: (user) => user.organizations.join(", ") },
            { key: "roles", header: "Roles", render: (user) => user.roles.join(", ") },
            { key: "activity", header: "Last active", render: (user) => user.lastActiveAt },
            { key: "tokens", header: "Monthly tokens", render: (user) => user.monthlyTokens.toLocaleString() }
          ]}
        />
      </div>
    </AccessGate>
  );
}
