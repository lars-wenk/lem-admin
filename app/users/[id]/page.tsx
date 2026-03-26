import { notFound } from "next/navigation";
import { AccessGate } from "@/components/access-gate";
import { PageHeader } from "@/components/page-header";
import { getUser } from "@/lib/admin-service";

export default async function UserDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getUser(id);

  if (!user) {
    notFound();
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
          kicker="User detail"
          title={user.name}
          description="User profile, org assignments, access posture, activity, and AI usage details for internal support and governance teams."
        />
        <section className="card">
          <div className="detail-grid">
            <div className="detail-block">
              <div className="detail-block__label">Email</div>
              <div className="detail-block__value">{user.email}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Status</div>
              <div className="detail-block__value">{user.status}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Organizations</div>
              <div className="detail-block__value">{user.organizations.length}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">AI interactions</div>
              <div className="detail-block__value">{user.aiInteractions}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Monthly tokens</div>
              <div className="detail-block__value">{user.monthlyTokens.toLocaleString()}</div>
            </div>
            <div className="detail-block">
              <div className="detail-block__label">Last active</div>
              <div className="detail-block__value">{user.lastActiveAt}</div>
            </div>
          </div>
        </section>
        <section className="card">
          <div className="section-heading">
            <div>
              <h2>Assigned roles</h2>
              <p>Future versions can merge Keycloak realm roles, client roles, and platform-derived entitlements here.</p>
            </div>
          </div>
          <div className="list">
            {user.roles.map((role) => (
              <div className="list-item" key={role}>
                <div>
                  <div className="list-item__title">{role}</div>
                  <div className="list-item__meta">Role grant visible for support troubleshooting</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AccessGate>
  );
}
