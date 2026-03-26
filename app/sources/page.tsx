import { AccessGate } from "@/components/access-gate";
import { PageHeader } from "@/components/page-header";

export default function SourcesPage() {
  return (
    <AccessGate roles={["platform_super_admin", "support_admin", "ai_governance_admin", "technical_operations_admin"]}>
      <div className="stack">
        <PageHeader
          kicker="Sources and indexing"
          title="Source-centric visibility for ingestion, reindexing, and citation reliability"
          description="This area joins uploaded sources, source scope, indexing state, deletion state, reindex requirements, and retrieval usage so operators can debug weak citations and missing knowledge."
        />
        <section className="card">
          <div className="module-grid">
            <article className="detail-block module-card">
              <h3>Source inventory</h3>
              <p>Filter by org, canvas, source type, trust posture, freshness, and indexing status.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Failure analysis</h3>
              <p>Show why indexing failed, what stage blocked, and whether the source is retryable, quarantined, or removed.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Retrieval link</h3>
              <p>Connect each source to chunk volume, retrieval events, citation usage, and AI quality outcomes.</p>
            </article>
          </div>
        </section>
      </div>
    </AccessGate>
  );
}
