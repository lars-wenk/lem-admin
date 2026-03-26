import { AccessGate } from "@/components/access-gate";
import { PageHeader } from "@/components/page-header";
import { StatusPill } from "@/components/status-pill";
import { getHealthServices } from "@/lib/admin-service";

export default async function HealthPage() {
  const services = await getHealthServices();

  return (
    <AccessGate roles={["platform_super_admin", "support_admin", "technical_operations_admin"]}>
      <div className="stack">
        <PageHeader
          kicker="Platform observability"
          title="Cross-service system health across the full LEM stack"
          description="The health module is the operator control center for product services, AI runtime, identity, retrieval, vector infrastructure, queues, and realtime dependencies."
        />
        <section className="card">
          <div className="section-heading">
            <div>
              <h2>Service matrix</h2>
              <p>Phase 1 exposes health, latency, errors, and version data. Later phases add dependency graphs, incidents, traces, and SLO burn rate.</p>
            </div>
          </div>
          <div className="list">
            {services.map((service) => (
              <div className="list-item" key={service.id}>
                <div>
                  <div className="list-item__title">{service.name}</div>
                  <div className="list-item__meta">
                    {service.domain} • {service.latencyMs}ms • {service.errorRate} errors • uptime {service.uptime} • build {service.version}
                  </div>
                </div>
                <StatusPill label={service.status} tone={service.status} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </AccessGate>
  );
}
