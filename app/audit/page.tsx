import { DataTable } from "@/components/data-table";
import { AccessGate } from "@/components/access-gate";
import { PageHeader } from "@/components/page-header";
import { StatusPill } from "@/components/status-pill";
import { getAuditLogs } from "@/lib/admin-service";

export default async function AuditPage() {
  const auditLogs = await getAuditLogs();

  return (
    <AccessGate roles={["platform_super_admin", "support_admin", "ai_governance_admin", "finance_billing_admin"]}>
      <div className="stack">
        <PageHeader
          kicker="Audit and activity"
          title="Governance trail for admin actions, config changes, and sensitive operations"
          description="The audit module captures admin activity, prompt changes, org configuration updates, workflow config changes, security-sensitive events, and failures with enough context to support trust and accountability."
        />
        <DataTable
          title="Recent audit events"
          description="Prepared for filtering by actor, entity, scope, action family, outcome, and time window."
          records={auditLogs}
          columns={[
            { key: "time", header: "Timestamp", render: (record) => record.timestamp },
            { key: "actor", header: "Actor", render: (record) => record.actor },
            { key: "action", header: "Action", render: (record) => record.action },
            { key: "entity", header: "Entity", render: (record) => record.entity },
            { key: "scope", header: "Scope", render: (record) => record.scope },
            { key: "outcome", header: "Outcome", render: (record) => <StatusPill label={record.outcome} tone={record.outcome} /> }
          ]}
        />
      </div>
    </AccessGate>
  );
}
