import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="ml-[220px] flex-1 flex flex-col min-w-0">
        <Topbar />
        <main className="flex-1 bg-zinc-50">{children}</main>
      </div>
    </div>
  );
}
