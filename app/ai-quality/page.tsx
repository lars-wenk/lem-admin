import { AccessGate } from "@/components/access-gate";
import { DataTable } from "@/components/data-table";
import { MetricGrid } from "@/components/metric-grid";
import { PageHeader } from "@/components/page-header";
import { getAIQualitySummary } from "@/lib/admin-service";
import { MetricCard } from "@/lib/types";

function asPercent(value: number | null): string {
  return value === null ? "n/a" : `${value.toFixed(1)}%`;
}

function asNumber(value: number | null): string {
  return value === null ? "n/a" : value.toFixed(2);
}

function asLatency(value: number | null): string {
  return value === null ? "n/a" : `${value.toFixed(0)} ms`;
}

export default async function AIQualityPage() {
  const quality = await getAIQualitySummary();

  const metrics: MetricCard[] = quality
    ? [
        {
          id: "acceptance-rate",
          label: "Helpful acceptance rate",
          value: asPercent(quality.summary.acceptance_rate),
          delta: `${quality.summary.helpful_count} accepted vs ${quality.summary.unhelpful_count} rejected`,
          tone: (quality.summary.acceptance_rate ?? 0) >= 75 ? "good" : "warn"
        },
        {
          id: "pending-review",
          label: "Pending reviews",
          value: quality.summary.pending_review_count.toLocaleString(),
          delta: `${quality.summary.total_requests.toLocaleString()} total requests in ${quality.window_days}d`,
          tone: quality.summary.pending_review_count > 25 ? "warn" : "default"
        },
        {
          id: "failures",
          label: "Execution failures",
          value: quality.summary.failed_requests.toLocaleString(),
          delta: `${quality.summary.completed_requests.toLocaleString()} completed`,
          tone: quality.summary.failed_requests > 0 ? "warn" : "good"
        },
        {
          id: "confidence",
          label: "Average confidence",
          value: asNumber(quality.summary.average_confidence),
          delta: "Across completed thinking results",
          tone: "default"
        },
        {
          id: "latency",
          label: "Average latency",
          value: asLatency(quality.summary.average_latency_ms),
          delta: "Thinking execution runtime",
          tone: "default"
        },
        {
          id: "retrieval-coverage",
          label: "Retrieval coverage",
          value: asPercent(quality.summary.retrieval_coverage_rate),
          delta: `Citation coverage ${asPercent(quality.summary.citation_coverage_rate)}`,
          tone: "warn"
        }
      ]
    : [
        { id: "helpful", label: "Helpful rating share", value: "84%", delta: "+1.7%", tone: "good" },
        { id: "reject", label: "Suggestion rejection rate", value: "11%", delta: "-0.8%", tone: "good" },
        { id: "hallucination", label: "Hallucination flags", value: "0.9%", delta: "+0.3%", tone: "warn" },
        { id: "citation", label: "Citation success", value: "91%", delta: "-1.9%", tone: "warn" },
        { id: "fallback", label: "Fallback response rate", value: "3.4%", delta: "+0.6%", tone: "warn" },
        { id: "agent-score", label: "Agent quality score", value: "4.2 / 5", delta: "-0.2", tone: "warn" }
      ];

  const byOperation = (quality?.by_operation ?? []).map((entry) => ({ id: entry.key, ...entry }));
  const byModel = (quality?.by_model ?? []).map((entry) => ({ id: entry.key, ...entry }));
  const byOrganization = (quality?.by_organization ?? []).map((entry) => ({ id: entry.key, ...entry }));

  return (
    <AccessGate roles={["platform_super_admin", "ai_governance_admin", "analytics_product_admin", "support_admin"]}>
      <div className="stack">
        <PageHeader
          kicker="AI quality and feedback"
          title="Quality, trust, and behavior monitoring for platform AI"
          description="This module is the governance surface for response quality, helpfulness, execution stability, retrieval quality, and model behavior across the LEM ecosystem."
        />
        <MetricGrid metrics={metrics} />

        <section className="card">
          <div className="section-heading">
            <div>
              <h2>Quality summary contract</h2>
              <p>
                {quality
                  ? `Live data from lem-thinking for the last ${quality.window_days} days, generated at ${new Date(quality.generated_at).toLocaleString("de-DE")}.`
                  : "Fallback view is active because the live lem-thinking quality summary is not currently available."}
              </p>
            </div>
          </div>
          <div className="module-grid">
            <article className="detail-block module-card">
              <h3>Platform lens</h3>
              <p>Watch quality by operation, model, and organization from one normalized contract instead of inferring from activity events.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Review signals</h3>
              <p>Accepted, rejected, and pending review states now come from persisted thinking result reviews, not guessed UI feedback trends.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Execution reliability</h3>
              <p>Failure and latency metrics are joined from thinking execution records so governance and platform teams can separate quality issues from runtime issues.</p>
            </article>
          </div>
        </section>

        {quality ? (
          <>
            <DataTable
              title="By operation"
              description="Quality and reliability split by thinking strategy."
              records={byOperation}
              columns={[
                { key: "key", header: "Operation", render: (record) => record.key },
                { key: "requests", header: "Requests", render: (record) => record.requests.toLocaleString() },
                { key: "acceptance", header: "Acceptance", render: (record) => asPercent(record.acceptance_rate) },
                { key: "pending", header: "Pending", render: (record) => record.pending_review.toLocaleString() },
                { key: "failed", header: "Failed", render: (record) => record.failed.toLocaleString() },
                { key: "latency", header: "Latency", render: (record) => asLatency(record.average_latency_ms) }
              ]}
            />
            <DataTable
              title="By model"
              description="Model-level quality and execution behavior."
              records={byModel}
              columns={[
                { key: "key", header: "Model", render: (record) => record.key },
                { key: "requests", header: "Requests", render: (record) => record.requests.toLocaleString() },
                { key: "helpful", header: "Helpful", render: (record) => record.helpful.toLocaleString() },
                { key: "unhelpful", header: "Rejected", render: (record) => record.unhelpful.toLocaleString() },
                { key: "confidence", header: "Confidence", render: (record) => asNumber(record.average_confidence) },
                { key: "latency", header: "Latency", render: (record) => asLatency(record.average_latency_ms) }
              ]}
            />
            <DataTable
              title="By organization"
              description="Tenant-level quality hotspots and review load."
              records={byOrganization}
              columns={[
                { key: "key", header: "Organization", render: (record) => record.key },
                { key: "requests", header: "Requests", render: (record) => record.requests.toLocaleString() },
                { key: "acceptance", header: "Acceptance", render: (record) => asPercent(record.acceptance_rate) },
                { key: "pending", header: "Pending", render: (record) => record.pending_review.toLocaleString() },
                { key: "failed", header: "Failed", render: (record) => record.failed.toLocaleString() },
                { key: "latency", header: "Latency", render: (record) => asLatency(record.average_latency_ms) }
              ]}
            />
          </>
        ) : null}
      </div>
    </AccessGate>
  );
}
