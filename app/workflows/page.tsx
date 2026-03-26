import { AccessGate } from "@/components/access-gate";
import { PageHeader } from "@/components/page-header";

export default function WorkflowsPage() {
  return (
    <AccessGate roles={["platform_super_admin", "support_admin", "technical_operations_admin", "ai_governance_admin"]}>
      <div className="stack">
        <PageHeader
          kicker="Workflow and orchestration"
          title="Operational visibility into workflows, automations, queues, and agent-triggered actions"
          description="This module covers workflow runs, job states, stuck retries, trigger history, noisy automations, orchestration decisions, and end-to-end traces as the platform matures."
        />
        <section className="card">
          <div className="module-grid">
            <article className="detail-block module-card">
              <h3>Run inspection</h3>
              <p>Expose workflow definitions, execution graphs, runtime, retries, and failure hotspots.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Queue health</h3>
              <p>Track backlog, retry storms, worker saturation, and stale jobs across lem-workflow and related services.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Automation trust</h3>
              <p>Measure trigger noise, policy violations, and whether auto-orchestration behaved as intended.</p>
            </article>
          </div>
        </section>
      </div>
    </AccessGate>
  );
}
