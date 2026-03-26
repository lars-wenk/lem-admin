"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/navigation";
import { AdminIdentity } from "@/lib/types";

interface SidebarProps {
  identity: AdminIdentity;
}

export function Sidebar({ identity }: SidebarProps) {
  const pathname = usePathname();
  const items = navigation.filter((item) => item.roles.some((role) => identity.roles.includes(role)));

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <div className="sidebar__eyebrow">LEM ecosystem</div>
        <div className="sidebar__title">lem-admin</div>
        <div className="sidebar__subtitle">Governance and control tower</div>
      </div>
      <nav className="sidebar__nav">
        {items.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

          return (
            <Link className={`sidebar__link ${active ? "sidebar__link--active" : ""}`} href={item.href} key={item.id}>
              <span>{item.label}</span>
              {item.badge ? <span className="sidebar__badge">{item.badge}</span> : null}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
