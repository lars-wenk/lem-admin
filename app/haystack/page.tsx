import { AccessGate } from "@/components/access-gate";
import { PageHeader } from "@/components/page-header";

export default function HaystackPage() {
  return (
    <AccessGate roles={["platform_super_admin", "ai_governance_admin", "technical_operations_admin", "support_admin"]}>
      <div className="stack">
        <PageHeader
          kicker="Haystack and knowledge"
          title="Learning pipelines, indexing health, and retrieval visibility"
          description="The Haystack module surfaces indexing jobs, chunk footprint, stale content, per-org knowledge usage, and retrieval health so admins can see what is indexed, what failed, and what is actually used."
        />
        <section className="card">
          <div className="module-grid">
            <article className="detail-block module-card">
              <h3>Pipeline overview</h3>
              <p>Track ingestion jobs, queue depth, retries, stale sources, and failed transforms across orgs and canvases.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Knowledge footprint</h3>
              <p>Show chunk counts, source freshness, indexed storage, and retrieval utilization by org, canvas, and source type.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Retrieval quality</h3>
              <p>Correlate citation success, retrieval relevance, and prompt behavior to diagnose why AI responses degrade.</p>
            </article>
          </div>
        </section>
      </div>
    </AccessGate>
  );
}
