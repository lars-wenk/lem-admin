import { AccessGate } from "@/components/access-gate";
import { PageHeader } from "@/components/page-header";

export default function SupportPage() {
  return (
    <AccessGate roles={["platform_super_admin", "support_admin", "technical_operations_admin"]}>
      <div className="stack">
        <PageHeader
          kicker="Support and troubleshooting"
          title="Operator tooling for investigation, triage, and safe remediation"
          description="Support tooling is separated from broad governance views so day-to-day operational investigation stays focused. This area will later hold guided diagnostics, trace pivots, and controlled support actions."
        />
        <section className="card">
          <div className="module-grid">
            <article className="detail-block module-card">
              <h3>User troubleshooting</h3>
              <p>Trace activity, source failures, workflow errors, and AI regressions affecting a specific customer or user.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Safe actions</h3>
              <p>Prepare for secure future actions like requeue job, refresh sync, invalidate cache, and force reindex with audit enforcement.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Escalation path</h3>
              <p>Escalate from support views into health, audit, workflow, and source detail pages without losing context.</p>
            </article>
          </div>
        </section>
      </div>
    </AccessGate>
  );
}
