import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getAdminIdentity, hasRole } from "@/lib/auth";
import { AdminRole } from "@/lib/types";

export async function AccessGate({ roles, children }: { roles: AdminRole[]; children: ReactNode }) {
  const identity = await getAdminIdentity();

  if (!identity) {
    redirect("/login");
  }

  if (!hasRole(identity, roles)) {
    redirect("/unauthorized");
  }

  return <>{children}</>;
}
