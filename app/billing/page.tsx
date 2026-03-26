import { AccessGate } from "@/components/access-gate";
import { PageHeader } from "@/components/page-header";

export default function BillingPage() {
  return (
    <AccessGate roles={["platform_super_admin", "finance_billing_admin"]}>
      <div className="stack">
        <PageHeader
          kicker="Billing and payments"
          title="Future-ready billing control plane with clean architectural seams"
          description="Billing is intentionally light in MVP. The architecture reserves clean modules for subscription plans, usage-based charging, invoices, payment failures, add-ons, and storage or token attribution without coupling that logic into unrelated areas."
        />
        <section className="card">
          <div className="module-grid">
            <article className="detail-block module-card">
              <h3>Ready now</h3>
              <p>Usage and cost attribution contracts, org-level billing placeholders, and finance-only access boundaries.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Later</h3>
              <p>Plans, invoices, payments, limits, entitlements, collections, and usage billing pipeline integration.</p>
            </article>
            <article className="detail-block module-card">
              <h3>Constraint</h3>
              <p>Do not spread billing logic into org or token modules. Keep one future ledger and entitlement model.</p>
            </article>
          </div>
        </section>
      </div>
    </AccessGate>
  );
}
