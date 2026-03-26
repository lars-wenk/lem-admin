import { AccessGate } from "@/components/access-gate";
import { MetricGrid } from "@/components/metric-grid";
import { PageHeader } from "@/components/page-header";

const metrics = [
  { id: "tokens-day", label: "Tokens today", value: "482M", delta: "+18.4%", tone: "warn" as const },
  { id: "cost-day", label: "Estimated cost today", value: "€7,420", delta: "+14.1%", tone: "warn" as const },
  { id: "top-org", label: "Top consuming org", value: "Northstar Health", delta: "21.9M monthly", tone: "default" as const },
  { id: "top-model", label: "Top model", value: "gpt-5.4", delta: "43% of spend", tone: "default" as const },
  { id: "spike", label: "Detected anomalies", value: "3", delta: "2 open investigations", tone: "warn" as const },
  { id: "optimization", label: "Potential savings", value: "11.8%", delta: "Through prompt routing and caching", tone: "good" as const }
];

export default function CostPage() {
  return (
    <AccessGate roles={["platform_super_admin", "finance_billing_admin", "analytics_product_admin", "ai_governance_admin"]}>
      <div className="stack">
        <PageHeader
          kicker="Token and cost observability"
          title="Consumption, attribution, anomalies, and spend readiness"
          description="This module answers who is consuming tokens, which models and features are expensive, where cost spikes originate, and how future billing and cost attribution can land cleanly."
        />
        <MetricGrid metrics={metrics} />
        <section className="card">
          <div className="section-heading">
            <div>
              <h2>Planned breakdowns</h2>
              <p>Designed to support daily, weekly, monthly, per-org, per-user, per-app, per-feature, per-agent, and per-model views from one normalized usage schema.</p>
            </div>
          </div>
          <div className="module-grid">
            <article className="detail-block module-card">
              <h3>Attribution path</h3>
              <p>`provider usage` -&gt; `LEM feature event` -&gt; `org/user/workspace context` -&gt; `cost estimate` -&gt; `billing ledger later`.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Optimization path</h3>
              <p>Surface costly prompts, poor routing, repeated retries, oversized context windows, and low-value agent loops.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Governance path</h3>
              <p>Restrict cost visibility to finance, governance, and platform leaders while exposing safe summaries to other operator roles.</p>
            </article>
          </div>
        </section>
      </div>
    </AccessGate>
  );
}
