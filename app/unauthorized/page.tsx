import { PageHeader } from "@/components/page-header";

export default function UnauthorizedPage() {
  return (
    <div className="stack">
      <PageHeader
        kicker="Access denied"
        title="You do not have permission to access this module"
        description="lem-admin separates platform-wide, org-scoped, read-only, and privileged actions. If you need additional access, request the relevant Keycloak role or scoped assignment."
      />
    </div>
  );
}
