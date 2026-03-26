import { AdminIdentity, AdminRole } from "@/lib/types";

const mockIdentity: AdminIdentity = {
  id: "admin_marina",
  email: "marina@lem.internal",
  displayName: "Marina Vogel",
  roles: ["platform_super_admin", "ai_governance_admin", "technical_operations_admin"],
  orgScopes: ["org_acme", "org_northstar", "org_solace"]
};

export async function getAdminIdentity(): Promise<AdminIdentity> {
  if (process.env.LEMSVC_MOCK_MODE === "true") {
    return mockIdentity;
  }

  // Placeholder for real Keycloak-backed session resolution.
  // In production, this reads the OIDC session, refreshes tokens server-side,
  // and maps Keycloak realm/client roles into the internal admin identity.
  return mockIdentity;
}

export function hasRole(identity: AdminIdentity, roles: AdminRole[]): boolean {
  return roles.some((role) => identity.roles.includes(role));
}

export function hasOrgAccess(identity: AdminIdentity, orgId: string): boolean {
  return identity.roles.includes("platform_super_admin") || identity.orgScopes.includes(orgId);
}
