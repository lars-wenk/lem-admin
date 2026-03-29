import { AccessGate } from "@/components/access-gate";
import { DataTable } from "@/components/data-table";
import { MetricGrid } from "@/components/metric-grid";
import { PageHeader } from "@/components/page-header";
import { StatusPill } from "@/components/status-pill";
import { getLearningDatasets } from "@/lib/admin-service";

export default async function LearningDatasetsPage() {
  const datasets = await getLearningDatasets();
  const active = datasets.filter((dataset) => dataset.status !== "deleted");
  const stale = datasets.filter((dataset) => dataset.status === "stale");
  const failed = datasets.filter((dataset) => dataset.syncStatus === "sync_failed" || dataset.status === "index_failed");
  const templates = datasets.filter((dataset) => dataset.type === "template");

  return (
    <AccessGate roles={["platform_super_admin", "support_admin", "ai_governance_admin", "technical_operations_admin", "analytics_product_admin"]}>
      <div className="stack">
        <PageHeader
          kicker="Curated retrieval datasets"
          title="Curated learning snippets and templates"
          description="This area shows the governed learning dataset inventory that feeds retrieval-oriented guidance, templates, and example suggestions across the LEM platform."
        />
        <MetricGrid
          metrics={[
            { id: "datasets-total", label: "Total datasets", value: String(datasets.length) },
            { id: "datasets-active", label: "Active datasets", value: String(active.length), tone: "good" },
            { id: "datasets-stale", label: "Stale datasets", value: String(stale.length), tone: stale.length ? "warn" : "default" },
            { id: "datasets-failed", label: "Failed sync/index", value: String(failed.length), tone: failed.length ? "danger" : "good" },
            { id: "datasets-templates", label: "Templates", value: String(templates.length) }
          ]}
        />
        <DataTable
          title="Dataset inventory"
          description="Curated datasets created from canvas captures, with current sync/index state and source linkage metadata."
          records={datasets}
          hrefBase="/learning-datasets"
          columns={[
            { key: "title", header: "Dataset", render: (dataset) => dataset.title },
            { key: "type", header: "Type", render: (dataset) => dataset.type },
            { key: "status", header: "Status", render: (dataset) => <StatusPill label={dataset.status} tone={dataset.status === "deleted" ? "failure" : dataset.status === "stale" ? "trial" : "success"} /> },
            { key: "sync", header: "Sync", render: (dataset) => <StatusPill label={dataset.syncStatus} tone={dataset.syncStatus === "sync_failed" ? "failure" : dataset.syncStatus === "index_pending" ? "trial" : "success"} /> },
            { key: "category", header: "Category", render: (dataset) => dataset.category ?? "-" },
            { key: "elements", header: "Elements", render: (dataset) => dataset.sourceElementCount },
            { key: "canvas", header: "Canvas", render: (dataset) => dataset.sourceCanvasId },
            { key: "updated", header: "Updated", render: (dataset) => dataset.updatedAt ? new Date(dataset.updatedAt).toLocaleString("en-US") : "-" }
          ]}
        />
      </div>
    </AccessGate>
  );
}
