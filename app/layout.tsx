import type { Metadata } from "next";
import { Sidebar } from "@/components/sidebar";
import { Topbar } from "@/components/topbar";
import { getAdminIdentity } from "@/lib/auth";
import "./globals.css";

export const metadata: Metadata = {
  title: "lem-admin",
  description: "Governance, observability, and administration for the LEM ecosystem"
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const identity = await getAdminIdentity();

  return (
    <html lang="en">
      <body>
        {identity ? (
          <div className="app-shell">
            <Sidebar identity={identity} />
            <main className="content">
              <Topbar identity={identity} />
              {children}
            </main>
          </div>
        ) : (
          children
        )}
      </body>
    </html>
  );
}
