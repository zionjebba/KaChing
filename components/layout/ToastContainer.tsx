"use client";

import { useApp } from "@/lib/context";
import { CheckCircle2 } from "lucide-react";

export default function ToastContainer() {
  const { toasts } = useApp();
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2.5">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="flex items-center gap-3 bg-zinc-900 text-white px-4 py-3 rounded-xl shadow-2xl text-sm font-medium animate-in slide-in-from-bottom-4 fade-in duration-200"
        >
          <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" />
          {t.message}
        </div>
      ))}
    </div>
  );
}
