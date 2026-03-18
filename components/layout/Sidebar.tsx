"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Package, Layers, ShoppingCart,
  Users, BarChart3, Settings, LogOut,
} from "lucide-react";

const NAV = [
  { href: "/dashboard",  label: "Dashboard",  icon: LayoutDashboard, group: "main" },
  { href: "/products",   label: "Products",   icon: Package,         group: "main" },
  { href: "/inventory",  label: "Inventory",  icon: Layers,          group: "main" },
  { href: "/sales",      label: "Sales",      icon: ShoppingCart,    group: "main" },
  { href: "/users",      label: "Users",      icon: Users,           group: "admin" },
  { href: "/reports",    label: "Reports",    icon: BarChart3,       group: "admin" },
  { href: "/settings",   label: "Settings",   icon: Settings,        group: "admin" },
];

export default function Sidebar() {
  const path = usePathname();

  return (
    <aside className="fixed top-0 left-0 bottom-0 w-[220px] bg-zinc-950 flex flex-col z-40">
      {/* Logo */}
      <div className="px-5 py-6 border-b border-white/[0.06]">
        <span className="font-black text-lg tracking-tight text-white">
          Stock<span className="text-blue-500">Wise</span>
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-0.5">
        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest px-2 pb-2">Main</p>
        {NAV.filter((n) => n.group === "main").map((n) => (
          <NavItem key={n.href} {...n} active={path === n.href} />
        ))}
        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest px-2 pt-4 pb-2">Admin</p>
        {NAV.filter((n) => n.group === "admin").map((n) => (
          <NavItem key={n.href} {...n} active={path === n.href} />
        ))}
      </nav>

      {/* User */}
      <div className="px-3 py-4 border-t border-white/[0.06]">
        <div className="flex items-center gap-2.5 px-2 py-2 mb-1">
          <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">A</div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-white truncate">Alice Johnson</p>
            <p className="text-[10px] text-zinc-500">Administrator</p>
          </div>
        </div>
        <Link href="/login" className="flex items-center gap-2.5 px-2 py-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] text-sm transition-colors">
          <LogOut size={15} />
          <span>Sign out</span>
        </Link>
      </div>
    </aside>
  );
}

function NavItem({ href, label, icon: Icon, active }: { href: string; label: string; icon: any; active: boolean }) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
        active
          ? "bg-blue-600 text-white shadow-sm"
          : "text-zinc-400 hover:text-white hover:bg-white/[0.06]"
      }`}
    >
      <Icon size={16} />
      {label}
    </Link>
  );
}
