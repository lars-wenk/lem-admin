"use client";

import { signIn } from "next-auth/react";

export function SignInButton() {
  return (
    <button className="login-card__button" onClick={() => signIn("keycloak", { callbackUrl: "/" })} type="button">
      Continue with Keycloak
    </button>
  );
}
