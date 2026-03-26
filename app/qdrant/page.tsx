import { AccessGate } from "@/components/access-gate";
import { PageHeader } from "@/components/page-header";

export default function QdrantPage() {
  return (
    <AccessGate roles={["platform_super_admin", "technical_operations_admin", "ai_governance_admin"]}>
      <div className="stack">
        <PageHeader
          kicker="Vector storage observability"
          title="Qdrant collections, capacity, node health, and operational balance"
          description="This area is dedicated vector observability, not a single stat widget. It is designed for node health, collection growth, replication state, query latency, insert failures, and orphaned index investigation."
        />
        <section className="card">
          <div className="module-grid">
            <article className="detail-block module-card">
              <h3>Storage and memory</h3>
              <p>Track vector counts, chunk density, memory pressure, and disk growth by collection and by org-facing feature.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Collections and shards</h3>
              <p>Expose replication state, shard imbalance, replica lag, and collection-level write or query failures.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Operational risks</h3>
              <p>Detect orphaned vectors, mismatched retention, missing delete propagation, and throughput bottlenecks.</p>
            </article>
          </div>
        </section>
      </div>
    </AccessGate>
  );
}
