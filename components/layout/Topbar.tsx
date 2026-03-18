"use client";

import { usePathname } from "next/navigation";
import { Bell } from "lucide-react";

const TITLES: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/products":  "Products",
  "/inventory": "Inventory",
  "/sales":     "Sales",
  "/users":     "Users",
  "/reports":   "Reports",
  "/settings":  "Settings",
};

export default function Topbar() {
  const path = usePathname();
  const title = TITLES[path] ?? "KaChing";

  return (
    <header className="h-16 bg-white border-b border-zinc-100 flex items-center justify-between px-8 sticky top-0 z-30">
      <h1 className="text-xl font-black text-zinc-900 tracking-tight">{title}</h1>
      <div className="flex items-center gap-3">
        <button className="relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-zinc-100 text-zinc-400 transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-600 rounded-full" />
        </button>
        <div className="w-px h-6 bg-zinc-100" />
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">A</div>
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-zinc-800">Alice Johnson</p>
            <p className="text-[10px] text-zinc-400">Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}
