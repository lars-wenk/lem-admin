import { notFound } from "next/navigation";
import { AccessGate } from "@/components/access-gate";
import { PageHeader } from "@/components/page-header";
import { StatusPill } from "@/components/status-pill";
import { getLearningDatasetDetail } from "@/lib/admin-service";

export default async function LearningDatasetDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const dataset = await getLearningDatasetDetail(id);

  if (!dataset) {
    notFound();
  }

  return (
    <AccessGate roles={["platform_super_admin", "support_admin", "ai_governance_admin", "technical_operations_admin", "analytics_product_admin"]}>
      <div className="stack">
        <PageHeader
          kicker="Curated dataset detail"
          title={dataset.title}
          description="Source linkage, sync health, retrieval metadata, and version state for a governed learning snippet or template."
        />

        <section className="card">
          <div className="detail-grid">
            <div className="detail-block">
              <div className="detail-block__label">Type</div>
              <div className="detail-block__value">{dataset.type}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Status</div>
              <div className="detail-block__value"><StatusPill label={dataset.status} tone={dataset.status === "deleted" ? "failure" : dataset.status === "stale" ? "trial" : "success"} /></div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Sync</div>
              <div className="detail-block__value"><StatusPill label={dataset.syncStatus} tone={dataset.syncStatus === "sync_failed" ? "failure" : dataset.syncStatus === "index_pending" || dataset.syncStatus === "sync_required" ? "trial" : "success"} /></div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Scope</div>
              <div className="detail-block__value">{dataset.scope}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Category</div>
              <div className="detail-block__value">{dataset.category ?? "-"}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Subcategory</div>
              <div className="detail-block__value">{dataset.subcategory ?? "-"}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Current version</div>
              <div className="detail-block__value">v{dataset.currentVersionNumber}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Version count</div>
              <div className="detail-block__value">{dataset.versionCount}</div>
            </div>
          </div>
        </section>

        <section className="card">
          <div className="section-heading">
            <div>
              <h2>Retrieval metadata</h2>
              <p>Curated metadata and semantic signals that drive retrieval quality and recommendation behavior.</p>
            </div>
          </div>
          <div className="detail-grid">
            <div className="detail-block">
              <div className="detail-block__label">Description</div>
              <div className="detail-block__value">{dataset.description ?? "-"}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Semantic summary</div>
              <div className="detail-block__value">{dataset.semanticSummary ?? "-"}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Keywords</div>
              <div className="detail-block__value">{dataset.semanticKeywords.length ? dataset.semanticKeywords.join(", ") : "-"}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Template flags</div>
              <div className="detail-block__value">{Object.keys(dataset.templateFlags).length ? Object.entries(dataset.templateFlags).map(([key, value]) => `${key}:${value ? "on" : "off"}`).join(", ") : "-"}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Content hash</div>
              <div className="detail-block__value">{dataset.contentHash}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Structure hash</div>
              <div className="detail-block__value">{dataset.structureHash}</div>
            </div>
          </div>
        </section>

        <section className="card">
          <div className="section-heading">
            <div>
              <h2>Usage analytics</h2>
              <p>First retrieval and interaction signals collected from the curated dataset retrieval path.</p>
            </div>
          </div>
          <div className="detail-grid">
            <div className="detail-block">
              <div className="detail-block__label">Retrieved</div>
              <div className="detail-block__value">{dataset.retrievedCount}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Suggested</div>
              <div className="detail-block__value">{dataset.suggestedCount}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Shown</div>
              <div className="detail-block__value">{dataset.shownCount}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Applied</div>
              <div className="detail-block__value">{dataset.appliedCount}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Dismissed</div>
              <div className="detail-block__value">{dataset.dismissedCount}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Referenced in output</div>
              <div className="detail-block__value">{dataset.referencedInOutputCount}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Total usage events</div>
              <div className="detail-block__value">{dataset.totalUsageEvents}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Last retrieved</div>
              <div className="detail-block__value">{dataset.lastRetrievedAt ?? "-"}</div>
            </div>
          </div>
        </section>

        <section className="card">
          <div className="section-heading">
            <div>
              <h2>Source and sync</h2>
              <p>Source linkage and latest sync outcome reported back from the retrieval indexing pipeline.</p>
            </div>
          </div>
          <div className="detail-grid">
            <div className="detail-block">
              <div className="detail-block__label">Organization</div>
              <div className="detail-block__value">{dataset.sourceOrgId}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Canvas</div>
              <div className="detail-block__value">{dataset.sourceCanvasId}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Board</div>
              <div className="detail-block__value">{dataset.sourceBoardId ?? "-"}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Linked elements</div>
              <div className="detail-block__value">{dataset.sourceElementIds.length ? dataset.sourceElementIds.join(", ") : "-"}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Drift status</div>
              <div className="detail-block__value">{dataset.driftStatus}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Active sync job</div>
              <div className="detail-block__value">{dataset.syncJobId ?? "-"}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Last successful index job</div>
              <div className="detail-block__value">{dataset.lastSuccessfulIndexJobId ?? "-"}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Last checked</div>
              <div className="detail-block__value">{dataset.lastCheckedAt ?? "-"}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Last synced</div>
              <div className="detail-block__value">{dataset.lastSyncedAt ?? "-"}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Last indexed version</div>
              <div className="detail-block__value">{dataset.lastIndexedVersionId ?? "-"}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Indexed chunks</div>
              <div className="detail-block__value">{dataset.lastIndexedChunkCount ?? "-"}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Indexed points</div>
              <div className="detail-block__value">{dataset.lastIndexedPointCount ?? "-"}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Indexed resource type</div>
              <div className="detail-block__value">{dataset.lastIndexedResourceType ?? "-"}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Last error</div>
              <div className="detail-block__value">{dataset.lastError ?? "-"}</div>
            </div>
          </div>
        </section>
      </div>
    </AccessGate>
  );
}
