import { redirect } from "next/navigation";
import { notFound } from "next/navigation";
import { AccessGate } from "@/components/access-gate";
import { PageHeader } from "@/components/page-header";
import { StatusPill } from "@/components/status-pill";
import { getOrganization } from "@/lib/admin-service";
import { getAdminIdentity, hasOrgAccess } from "@/lib/auth";

export default async function OrganizationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const org = await getOrganization(id);

  if (!org) {
    notFound();
  }

  const identity = await getAdminIdentity();

  if (identity && !hasOrgAccess(identity, org.id) && !identity.roles.includes("platform_super_admin")) {
    redirect("/unauthorized");
  }

  return (
    <AccessGate
      roles={[
        "platform_super_admin",
        "support_admin",
        "org_admin_viewer",
        "ai_governance_admin",
        "finance_billing_admin",
        "technical_operations_admin",
        "analytics_product_admin"
      ]}
    >
      <div className="stack">
        <PageHeader
          kicker="Organization detail"
          title={org.name}
          description="Org drilldown combining product activity, AI quality, source footprint, workflow performance, and governance overrides in a single admin surface."
        />
        <section className="card">
          <div className="section-heading">
            <div>
              <h2>Org summary</h2>
              <p>Platform-wide and org-scoped admins see the same entity model but only the scopes they are permitted to access.</p>
            </div>
            <StatusPill label={org.status} tone={org.status} />
          </div>
          <div className="detail-grid">
            <div className="detail-block">
              <div className="detail-block__label">Created</div>
              <div className="detail-block__value">{org.createdAt}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Users / seats</div>
              <div className="detail-block__value">{org.users}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Workspaces / canvases</div>
              <div className="detail-block__value">
                {org.workspaces} / {org.canvases}
              </div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Sources</div>
              <div className="detail-block__value">{org.sources.toLocaleString()}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Storage usage</div>
              <div className="detail-block__value">{org.storageGb.toFixed(1)} GB</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Monthly tokens</div>
              <div className="detail-block__value">{org.monthlyTokens.toLocaleString()}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">AI quality score</div>
              <div className="detail-block__value">{org.aiScore.toFixed(1)} / 5</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Workflow success</div>
              <div className="detail-block__value">{org.workflowSuccessRate.toFixed(1)}%</div>
            </div>
          </div>
        </section>
        <section className="card">
          <div className="section-heading">
            <div>
              <h2>Configured feature flags</h2>
              <p>Future org-level prompt overrides, plan entitlements, and billing constraints can bind to this same config surface.</p>
            </div>
          </div>
          <div className="list">
            {org.featureFlags.map((flag) => (
              <div className="list-item" key={flag}>
                <div>
                  <div className="list-item__title">{flag}</div>
                  <div className="list-item__meta">Org-scoped configuration exposed directly from the active LEM service contracts</div>
                </div>
                <StatusPill label="active" tone="active" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </AccessGate>
  );
}
