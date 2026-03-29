import { AdminIdentity } from "@/lib/types";
import { LogoutLink } from "@/components/logout-link";

interface TopbarProps {
  identity: AdminIdentity;
}

export function Topbar({ identity }: TopbarProps) {
  return (
    <header className="topbar">
      <div>
        <div className="topbar__search">Global admin search, incidents, orgs, users, prompts</div>
      </div>
      <div className="topbar__meta">
        <span className="pill">prod-eu</span>
        <span className="pill pill--alert">3 open alerts</span>
        <div className="topbar__user">
          <strong>{identity.displayName}</strong>
          <span>{identity.email}</span>
        </div>
        <LogoutLink />
      </div>
    </header>
  );
}
