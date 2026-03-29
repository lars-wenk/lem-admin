import { redirect } from "next/navigation";
import { SignInButton } from "@/app/login/sign-in-button";
import { getAdminIdentity } from "@/lib/auth";

export default async function LoginPage() {
  const identity = await getAdminIdentity();

  if (identity) {
    redirect("/");
  }

  return (
    <div className="login-shell">
      <div className="login-card">
        <div className="page-header__kicker">LEM ecosystem</div>
        <h1>lem-admin</h1>
        <p>
          Sign in with Keycloak to access governance, observability, prompt controls, and platform operations across the LEM
          ecosystem.
        </p>
        <SignInButton />
        <div className="login-card__meta">
          Required roles are resolved from Keycloak realm roles, client roles, and scoped claims or groups.
        </div>
      </div>
    </div>
  );
}
