import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { AdminIdentity, AdminRole } from "@/lib/types";

const mockIdentity: AdminIdentity = {
  id: "admin_marina",
  email: "marina@lem.internal",
  displayName: "Marina Vogel",
  roles: ["platform_super_admin", "ai_governance_admin", "technical_operations_admin"],
  orgScopes: ["org_acme", "org_northstar", "org_solace"]
};

export async function getAdminIdentity(): Promise<AdminIdentity | null> {
  if (process.env.LEMSVC_MOCK_MODE === "true") {
    return mockIdentity;
  }

  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return null;
  }

  return {
    id: session.user.id,
    email: session.user.email ?? "",
    displayName: session.user.name ?? session.user.email ?? "Unknown admin",
    roles: session.user.roles as AdminRole[],
    orgScopes: session.user.orgScopes
  };
}

export function hasRole(identity: AdminIdentity, roles: AdminRole[]): boolean {
  return roles.some((role) => identity.roles.includes(role));
}

export function hasOrgAccess(identity: AdminIdentity, orgId: string): boolean {
  return identity.roles.includes("platform_super_admin") || identity.orgScopes.includes(orgId);
}
