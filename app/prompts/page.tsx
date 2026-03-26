import { DataTable } from "@/components/data-table";
import { AccessGate } from "@/components/access-gate";
import { PageHeader } from "@/components/page-header";
import { StatusPill } from "@/components/status-pill";
import { getPrompts } from "@/lib/admin-service";

export default async function PromptsPage() {
  const prompts = await getPrompts();

  return (
    <AccessGate roles={["platform_super_admin", "ai_governance_admin"]}>
      <div className="stack">
        <PageHeader
          kicker="Prompt and agent governance"
          title="Prompt lifecycle control for system, role, skill, and orchestration behavior"
          description="This module is the control plane for prompt definitions, version activation, rollback, org overrides, and governance evidence about who changed what and why."
        />
        <DataTable
          title="Prompt definitions"
          description="Phase 1 delivers inventory and version visibility. Later phases add compare, preview, approval flows, test harnesses, and rollout policies."
          records={prompts}
          columns={[
            { key: "name", header: "Prompt", render: (prompt) => prompt.name },
            { key: "category", header: "Category", render: (prompt) => prompt.category },
            { key: "version", header: "Active version", render: (prompt) => prompt.activeVersion },
            { key: "scope", header: "Scope", render: (prompt) => prompt.scope },
            { key: "owner", header: "Owner", render: (prompt) => prompt.owner },
            { key: "status", header: "Status", render: (prompt) => <StatusPill label={prompt.status} tone={prompt.status === "active" ? "active" : "trial"} /> }
          ]}
        />
      </div>
    </AccessGate>
  );
}
