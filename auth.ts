import type { NextAuthOptions } from "next-auth";
import type { JWT } from "next-auth/jwt";
import KeycloakProvider from "next-auth/providers/keycloak";

type InternalAdminRole =
  | "platform_super_admin"
  | "support_admin"
  | "org_admin_viewer"
  | "ai_governance_admin"
  | "finance_billing_admin"
  | "technical_operations_admin"
  | "analytics_product_admin";

type TokenClaims = {
  exp?: number;
  email?: string;
  name?: string;
  preferred_username?: string;
  realm_access?: { roles?: string[] };
  resource_access?: Record<string, { roles?: string[] }>;
  groups?: string[];
  lem_org_scopes?: string[];
  org_scopes?: string[];
};

const roleMap: Record<string, InternalAdminRole> = {
  lem_admin_platform_super_admin: "platform_super_admin",
  lem_admin_support_admin: "support_admin",
  lem_admin_org_admin_viewer: "org_admin_viewer",
  lem_admin_ai_governance_admin: "ai_governance_admin",
  lem_admin_finance_billing_admin: "finance_billing_admin",
  lem_admin_technical_operations_admin: "technical_operations_admin",
  lem_admin_analytics_product_admin: "analytics_product_admin"
};

function decodeTokenClaims(token?: string | null): TokenClaims {
  if (!token) {
    return {};
  }

  try {
    const payload = token.split(".")[1];

    if (!payload) {
      return {};
    }

    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const json = Buffer.from(normalized, "base64").toString("utf-8");
    return JSON.parse(json) as TokenClaims;
  } catch {
    return {};
  }
}

function extractAdminRoles(claims: TokenClaims, clientId: string): InternalAdminRole[] {
  const roles = new Set<string>();

  claims.realm_access?.roles?.forEach((role) => roles.add(role));
  claims.resource_access?.[clientId]?.roles?.forEach((role) => roles.add(role));

  return Array.from(roles)
    .map((role) => roleMap[role])
    .filter((role): role is InternalAdminRole => Boolean(role));
}

function extractOrgScopes(claims: TokenClaims): string[] {
  const scopes = new Set<string>();

  claims.lem_org_scopes?.forEach((scope) => scopes.add(scope));
  claims.org_scopes?.forEach((scope) => scopes.add(scope));

  claims.groups?.forEach((group) => {
    const normalized = group.trim();
    const slashMatch = normalized.match(/^\/orgs\/([^/]+)$/);
    const colonMatch = normalized.match(/^(?:org|lem-org):(.+)$/);

    if (slashMatch?.[1]) {
      scopes.add(slashMatch[1]);
    }

    if (colonMatch?.[1]) {
      scopes.add(colonMatch[1]);
    }
  });

  return Array.from(scopes);
}

async function refreshAccessToken(token: JWT): Promise<JWT> {
  const issuer = process.env.KEYCLOAK_ISSUER_URL;
  const clientId = process.env.KEYCLOAK_CLIENT_ID;
  const clientSecret = process.env.KEYCLOAK_CLIENT_SECRET;

  if (!issuer || !clientId || !clientSecret || !token.refreshToken) {
    return { ...token, error: "RefreshAccessTokenError" };
  }

  const response = await fetch(`${issuer}/protocol/openid-connect/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: token.refreshToken
    })
  });

  const refreshed = (await response.json()) as {
    access_token?: string;
    expires_in?: number;
    refresh_token?: string;
    id_token?: string;
    error?: string;
  };

  if (!response.ok || !refreshed.access_token || !refreshed.expires_in) {
    return { ...token, error: "RefreshAccessTokenError" };
  }

  const claims = decodeTokenClaims(refreshed.access_token);

  return {
    ...token,
    accessToken: refreshed.access_token,
    accessTokenExpiresAt: Date.now() + refreshed.expires_in * 1000,
    refreshToken: refreshed.refresh_token ?? token.refreshToken,
    idToken: refreshed.id_token ?? token.idToken,
    roles: extractAdminRoles(claims, clientId),
    orgScopes: extractOrgScopes(claims),
    error: undefined
  };
}

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    KeycloakProvider({
      clientId: process.env.KEYCLOAK_CLIENT_ID ?? "",
      clientSecret: process.env.KEYCLOAK_CLIENT_SECRET ?? "",
      issuer: process.env.KEYCLOAK_ISSUER_URL ?? ""
    })
  ],
  pages: {
    signIn: "/login"
  },
  session: {
    strategy: "jwt"
  },
  callbacks: {
    async jwt({ token, account, profile, user }) {
      const clientId = process.env.KEYCLOAK_CLIENT_ID ?? "";

      if (account) {
        const claims = decodeTokenClaims(account.access_token);
        const preferredUsername =
          typeof (profile as { preferred_username?: unknown } | undefined)?.preferred_username === "string"
            ? (profile as { preferred_username: string }).preferred_username
            : user.email ?? token.email;

        return {
          ...token,
          sub: user.id ?? token.sub ?? "",
          email: user.email ?? token.email,
          name: user.name ?? token.name,
          preferredUsername,
          accessToken: account.access_token,
          refreshToken: account.refresh_token,
          idToken: account.id_token,
          accessTokenExpiresAt: account.expires_at ? account.expires_at * 1000 : Date.now() + 5 * 60 * 1000,
          roles: extractAdminRoles(claims, clientId),
          orgScopes: extractOrgScopes(claims)
        } as JWT;
      }

      if (token.accessTokenExpiresAt && Date.now() < token.accessTokenExpiresAt - 60_000) {
        return token;
      }

      return refreshAccessToken(token);
    },
    async session({ session, token }) {
      session.user = {
        ...session.user,
        id: token.sub ?? "",
        email: token.email ?? session.user?.email ?? "",
        name: token.name ?? session.user?.name ?? "",
        roles: token.roles ?? [],
        orgScopes: token.orgScopes ?? []
      };
      session.accessToken = token.accessToken;
      session.error = token.error;
      return session;
    }
  }
};
