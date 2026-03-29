import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      roles: string[];
      orgScopes: string[];
    };
    accessToken?: string;
    error?: "RefreshAccessTokenError";
  }

  interface User {
    id: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    refreshToken?: string;
    idToken?: string;
    accessTokenExpiresAt?: number;
    roles?: string[];
    orgScopes?: string[];
    preferredUsername?: string;
    error?: "RefreshAccessTokenError";
  }
}
