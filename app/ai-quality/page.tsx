import { AccessGate } from "@/components/access-gate";
import { MetricGrid } from "@/components/metric-grid";
import { PageHeader } from "@/components/page-header";

const metrics = [
  { id: "helpful", label: "Helpful rating share", value: "84%", delta: "+1.7%", tone: "good" as const },
  { id: "reject", label: "Suggestion rejection rate", value: "11%", delta: "-0.8%", tone: "good" as const },
  { id: "hallucination", label: "Hallucination flags", value: "0.9%", delta: "+0.3%", tone: "warn" as const },
  { id: "citation", label: "Citation success", value: "91%", delta: "-1.9%", tone: "warn" as const },
  { id: "fallback", label: "Fallback response rate", value: "3.4%", delta: "+0.6%", tone: "warn" as const },
  { id: "agent-score", label: "Agent quality score", value: "4.2 / 5", delta: "-0.2", tone: "warn" as const }
];

export default function AIQualityPage() {
  return (
    <AccessGate roles={["platform_super_admin", "ai_governance_admin", "analytics_product_admin", "support_admin"]}>
      <div className="stack">
        <PageHeader
          kicker="AI quality and feedback"
          title="Quality, trust, and behavior monitoring for platform AI"
          description="This module is the governance surface for response quality, helpfulness, hallucination risk, retrieval quality, model fallback behavior, and prompt change impact across agents and organizations."
        />
        <MetricGrid metrics={metrics} />
        <section className="card">
          <div className="section-heading">
            <div>
              <h2>What this module controls</h2>
              <p>Phase 1 focuses on visibility and detection. Future phases add experiment analysis, prompt-level impact, and automated policy enforcement.</p>
            </div>
          </div>
          <div className="module-grid">
            <article className="detail-block module-card">
              <h3>Platform lens</h3>
              <p>Watch quality by model, agent, prompt version, feature, and retrieval strategy across the full ecosystem.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Org drilldowns</h3>
              <p>Separate tenant-level quality regressions from global failures so support and governance teams do not chase the wrong issue.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Prompt impact</h3>
              <p>Correlate prompt rollout dates with feedback trends, fallbacks, error rates, and citation success.</p>
            </article>
          </div>
        </section>
      </div>
    </AccessGate>
  );
}
