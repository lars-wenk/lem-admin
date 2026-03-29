import { AccessGate } from "@/components/access-gate";
import { DataTable } from "@/components/data-table";
import { MetricGrid } from "@/components/metric-grid";
import { PageHeader } from "@/components/page-header";
import { SimpleBarChart } from "@/components/simple-chart";
import { getAITokenUsageSummary } from "@/lib/admin-service";
import { ChartPoint, MetricCard } from "@/lib/types";

function formatNumber(value: number): string {
  return value.toLocaleString("en-US");
}

function formatAverage(value: number | null): string {
  return value === null ? "n/a" : value.toFixed(0);
}

export default async function CostPage() {
  const usage = await getAITokenUsageSummary();

  const topOrganization = usage?.by_organization[0] ?? null;
  const topModel = usage?.by_model[0] ?? null;
  const topOperation = usage?.by_operation[0] ?? null;
  const chartPoints: ChartPoint[] = (usage?.series ?? []).map((entry) => ({
    label: new Date(entry.label).toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" }),
    value: entry.total_tokens
  }));

  const metrics: MetricCard[] = usage
    ? [
        {
          id: "tokens-total",
          label: "Total tokens",
          value: formatNumber(usage.summary.total_tokens),
          delta: `${formatNumber(usage.summary.total_requests)} requests in ${usage.window_days}d`,
          tone: "warn"
        },
        {
          id: "input-output",
          label: "Input / output split",
          value: `${formatNumber(usage.summary.total_input_tokens)} / ${formatNumber(usage.summary.total_output_tokens)}`,
          delta: "Prompt vs completion token volume",
          tone: "default"
        },
        {
          id: "avg-request",
          label: "Average tokens per request",
          value: formatAverage(usage.summary.average_tokens_per_request),
          delta: "Across completed and pending tracked requests",
          tone: "default"
        },
        {
          id: "top-org",
          label: "Top consuming org",
          value: topOrganization?.key ?? "n/a",
          delta: topOrganization ? `${formatNumber(topOrganization.total_tokens)} tokens` : undefined,
          tone: "warn"
        },
        {
          id: "top-model",
          label: "Top model",
          value: topModel?.key ?? "n/a",
          delta: topModel ? `${formatNumber(topModel.total_tokens)} tokens` : undefined,
          tone: "default"
        },
        {
          id: "top-operation",
          label: "Top operation",
          value: topOperation?.key ?? "n/a",
          delta: topOperation ? `${formatNumber(topOperation.total_tokens)} tokens` : undefined,
          tone: "default"
        }
      ]
    : [
        { id: "tokens-day", label: "Tokens today", value: "482M", delta: "+18.4%", tone: "warn" },
        { id: "cost-day", label: "Estimated cost today", value: "€7,420", delta: "+14.1%", tone: "warn" },
        { id: "top-org", label: "Top consuming org", value: "Northstar Health", delta: "21.9M monthly", tone: "default" },
        { id: "top-model", label: "Top model", value: "gpt-5.4", delta: "43% of spend", tone: "default" },
        { id: "spike", label: "Detected anomalies", value: "3", delta: "2 open investigations", tone: "warn" },
        { id: "optimization", label: "Potential savings", value: "11.8%", delta: "Through prompt routing and caching", tone: "good" }
      ];

  const byOrganization = (usage?.by_organization ?? []).map((entry) => ({ id: entry.key, ...entry }));
  const byModel = (usage?.by_model ?? []).map((entry) => ({ id: entry.key, ...entry }));
  const byOperation = (usage?.by_operation ?? []).map((entry) => ({ id: entry.key, ...entry }));

  return (
    <AccessGate roles={["platform_super_admin", "finance_billing_admin", "analytics_product_admin", "ai_governance_admin"]}>
      <div className="stack">
        <PageHeader
          kicker="Token and cost observability"
          title="Consumption, attribution, anomalies, and spend readiness"
          description="This module now uses live lem-thinking token usage data for platform consumption analysis. Billing rates and invoice logic can layer on top later without changing the usage contract."
        />
        <MetricGrid metrics={metrics} />

        {usage ? (
          <SimpleBarChart
            title="Token volume"
            subtitle={`Daily token totals for the last ${usage.window_days} days`}
            points={chartPoints}
          />
        ) : null}

        <section className="card">
          <div className="section-heading">
            <div>
              <h2>Attribution status</h2>
              <p>
                {usage
                  ? `Live token usage from lem-thinking, generated at ${new Date(usage.generated_at).toLocaleString("de-DE")}. Pricing is still intentionally separate from usage accounting.`
                  : "Fallback view is active because the live lem-thinking token usage summary is not currently available."}
              </p>
            </div>
          </div>
          <div className="module-grid">
            <article className="detail-block module-card">
              <h3>Usage ledger</h3>
              <p>Requests, models, operations, and organizations now have a shared token contract that future billing can consume without re-deriving platform usage.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Cost readiness</h3>
              <p>Real token volume is available now. Monetary cost should only be layered on once provider price books, plan rules, and discounts are normalized.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Optimization path</h3>
              <p>High-token operations and noisy models are visible directly, which is the prerequisite for routing, caching, and prompt-size optimization.</p>
            </article>
          </div>
        </section>

        {usage ? (
          <>
            <DataTable
              title="By organization"
              description="Token usage concentration across visible organizations."
              records={byOrganization}
              columns={[
                { key: "key", header: "Organization", render: (record) => record.key },
                { key: "requests", header: "Requests", render: (record) => formatNumber(record.requests) },
                { key: "input", header: "Input", render: (record) => formatNumber(record.input_tokens) },
                { key: "output", header: "Output", render: (record) => formatNumber(record.output_tokens) },
                { key: "total", header: "Total", render: (record) => formatNumber(record.total_tokens) },
                { key: "avg", header: "Avg / req", render: (record) => formatAverage(record.average_tokens_per_request) }
              ]}
            />
            <DataTable
              title="By model"
              description="Model-level token consumption and request density."
              records={byModel}
              columns={[
                { key: "key", header: "Model", render: (record) => record.key },
                { key: "requests", header: "Requests", render: (record) => formatNumber(record.requests) },
                { key: "input", header: "Input", render: (record) => formatNumber(record.input_tokens) },
                { key: "output", header: "Output", render: (record) => formatNumber(record.output_tokens) },
                { key: "total", header: "Total", render: (record) => formatNumber(record.total_tokens) },
                { key: "avg", header: "Avg / req", render: (record) => formatAverage(record.average_tokens_per_request) }
              ]}
            />
            <DataTable
              title="By operation"
              description="Feature and workflow hotspot analysis by thinking strategy."
              records={byOperation}
              columns={[
                { key: "key", header: "Operation", render: (record) => record.key },
                { key: "requests", header: "Requests", render: (record) => formatNumber(record.requests) },
                { key: "input", header: "Input", render: (record) => formatNumber(record.input_tokens) },
                { key: "output", header: "Output", render: (record) => formatNumber(record.output_tokens) },
                { key: "total", header: "Total", render: (record) => formatNumber(record.total_tokens) },
                { key: "avg", header: "Avg / req", render: (record) => formatAverage(record.average_tokens_per_request) }
              ]}
            />
          </>
        ) : null}
      </div>
    </AccessGate>
  );
}
