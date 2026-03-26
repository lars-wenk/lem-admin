import { AccessGate } from "@/components/access-gate";
import { PageHeader } from "@/components/page-header";

export default function SettingsPage() {
  return (
    <AccessGate roles={["platform_super_admin", "technical_operations_admin", "ai_governance_admin"]}>
      <div className="stack">
        <PageHeader
          kicker="Settings and configuration"
          title="Platform policies, environments, and privileged configuration"
          description="This module is reserved for tightly governed configuration surfaces: integration settings, feature policy switches, AI policy controls, environment separation, and operational defaults."
        />
        <section className="card">
          <div className="module-grid">
            <article className="detail-block module-card">
              <h3>Environment-aware</h3>
              <p>Separate dev, stage, and prod settings and make production changes highly visible and auditable.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Least privilege</h3>
              <p>Only expose configuration controls to roles that require them, with read-only mirrors for oversight roles where appropriate.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Governed changes</h3>
              <p>Privilege prompt, orchestration, and policy changes with stronger audit evidence and approval flows later.</p>
            </article>
          </div>
        </section>
      </div>
    </AccessGate>
  );
}
