import { DataTable } from "@/components/data-table";
import { AccessGate } from "@/components/access-gate";
import { MetricGrid } from "@/components/metric-grid";
import { PageHeader } from "@/components/page-header";
import { SimpleBarChart } from "@/components/simple-chart";
import { StatusPill } from "@/components/status-pill";
import { getOverviewData } from "@/lib/admin-service";

export default async function HomePage() {
  const overview = await getOverviewData();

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
          kicker="Executive dashboard"
          title="Platform governance, health, and risk in one control surface"
          description="This landing view gives internal operators a single answer to platform health, adoption, AI quality, cost, retrieval reliability, and operational risk across lem-app, lem-api, lem-thinking, lem-workflow, lem-platform, and lem-collab."
        />
        <MetricGrid metrics={overview.metrics} />
        <div className="grid grid--2">
          <SimpleBarChart title="Token usage trend" subtitle="Daily token volume in millions" points={overview.tokenUsage} />
          <SimpleBarChart title="AI quality signals" subtitle="Feedback signal mix across the last 24 hours" points={overview.aiQuality} />
        </div>
        <div className="split">
          <section className="card">
            <div className="section-heading">
              <div>
                <h2>Active incidents and risky areas</h2>
                <p>Critical alerts surface here before operators drill down into service or module detail pages.</p>
              </div>
            </div>
            <div className="list">
              {overview.alerts.map((alert) => (
                <div className="list-item" key={alert.id}>
                  <div>
                    <div className="list-item__title">{alert.title}</div>
                    <div className="list-item__meta">
                      {alert.source} • {alert.updatedAt}
                    </div>
                  </div>
                  <StatusPill
                    label={`${alert.severity} • ${alert.status}`}
                    tone={alert.severity === "high" || alert.severity === "critical" ? "failure" : "trial"}
                  />
                </div>
              ))}
            </div>
          </section>
          <section className="card">
            <div className="section-heading">
              <div>
                <h2>Service health snapshot</h2>
                <p>Platform systems, identity, retrieval, vector storage, and automation health.</p>
              </div>
            </div>
            <div className="list">
              {overview.services.slice(0, 6).map((service) => (
                <div className="list-item" key={service.id}>
                  <div>
                    <div className="list-item__title">{service.name}</div>
                    <div className="list-item__meta">
                      {service.latencyMs}ms • {service.errorRate} errors • {service.version}
                    </div>
                  </div>
                  <StatusPill label={service.status} tone={service.status} />
                </div>
              ))}
            </div>
          </section>
        </div>
        <DataTable
          title="Organizations needing attention"
          description="Executive-friendly rollup with direct drilldown into usage, AI health, workflow stability, and feature configuration."
          records={overview.organizations}
          hrefBase="/organizations"
          columns={[
            { key: "name", header: "Organization", render: (org) => org.name },
            { key: "status", header: "Status", render: (org) => <StatusPill label={org.status} tone={org.status} /> },
            { key: "users", header: "Users", render: (org) => org.users.toLocaleString() },
            { key: "tokens", header: "Monthly tokens", render: (org) => org.monthlyTokens.toLocaleString() },
            { key: "ai-score", header: "AI score", render: (org) => org.aiScore.toFixed(1) },
            { key: "workflow", header: "Workflow success", render: (org) => `${org.workflowSuccessRate.toFixed(1)}%` }
          ]}
        />
      </div>
    </AccessGate>
  );
}
