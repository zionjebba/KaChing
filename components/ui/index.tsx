"use client";

import { ReactNode, ButtonHTMLAttributes, InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { X } from "lucide-react";

/* ── Badge ── */
type BadgeVariant = "green" | "red" | "amber" | "blue" | "gray" | "indigo";
const badgeStyles: Record<BadgeVariant, string> = {
  green:  "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  red:    "bg-red-50 text-red-700 ring-1 ring-red-200",
  amber:  "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  blue:   "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
  gray:   "bg-zinc-100 text-zinc-600 ring-1 ring-zinc-200",
  indigo: "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200",
};
export function Badge({ variant = "gray", children }: { variant?: BadgeVariant; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${badgeStyles[variant]}`}>
      {children}
    </span>
  );
}

/* ── Button ── */
type BtnVariant = "primary" | "danger" | "outline" | "ghost" | "success";
const btnStyles: Record<BtnVariant, string> = {
  primary: "bg-blue-600 hover:bg-blue-700 text-white shadow-sm",
  danger:  "bg-red-500 hover:bg-red-600 text-white shadow-sm",
  outline: "bg-white hover:bg-zinc-50 text-zinc-700 ring-1 ring-zinc-200 shadow-sm",
  ghost:   "bg-transparent hover:bg-blue-50 text-blue-600",
  success: "bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm",
};
interface BtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: BtnVariant;
  size?: "sm" | "md";
  children: ReactNode;
}
export function Button({ variant = "primary", size = "md", children, className = "", ...props }: BtnProps) {
  const sz = size === "sm" ? "px-3 py-1.5 text-xs gap-1.5" : "px-4 py-2 text-sm gap-2";
  return (
    <button
      className={`inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed ${sz} ${btnStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

/* ── Input ── */
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}
export function Input({ label, error, className = "", ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wide">{label}</label>}
      <input
        className={`w-full px-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-zinc-400 ${error ? "border-red-400 focus:ring-red-400" : ""} ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}

/* ── Select ── */
interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  children: ReactNode;
}
export function Select({ label, children, className = "", ...props }: SelectProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wide">{label}</label>}
      <select
        className={`w-full px-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${className}`}
        {...props}
      >
        {children}
      </select>
    </div>
  );
}

/* ── Textarea ── */
interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}
export function Textarea({ label, className = "", ...props }: TextareaProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wide">{label}</label>}
      <textarea
        className={`w-full px-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none placeholder:text-zinc-400 ${className}`}
        {...props}
      />
    </div>
  );
}

/* ── Modal ── */
export function Modal({
  title, children, footer, onClose,
}: {
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100">
          <h2 className="font-bold text-zinc-900 text-base">{title}</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-zinc-100 text-zinc-400 hover:text-zinc-700 transition-colors"
          >
            <X size={16} />
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
        {footer && (
          <div className="flex justify-end gap-2.5 px-6 py-4 border-t border-zinc-100 bg-zinc-50/50">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Card ── */
export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`bg-white rounded-2xl border border-zinc-100 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

/* ── Empty State ── */
export function EmptyState({ icon, title, subtitle }: { icon: ReactNode; title: string; subtitle?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-400 mb-3">
        {icon}
      </div>
      <p className="font-semibold text-zinc-800 mb-1">{title}</p>
      {subtitle && <p className="text-sm text-zinc-400">{subtitle}</p>}
    </div>
  );
}

/* ── Alert ── */
type AlertVariant = "amber" | "red" | "green" | "blue";
const alertStyles: Record<AlertVariant, string> = {
  amber: "bg-amber-50 border-amber-200 text-amber-800",
  red:   "bg-red-50 border-red-200 text-red-800",
  green: "bg-emerald-50 border-emerald-200 text-emerald-800",
  blue:  "bg-blue-50 border-blue-200 text-blue-800",
};
export function Alert({ variant = "amber", children }: { variant?: AlertVariant; children: ReactNode }) {
  return (
    <div className={`flex items-start gap-2.5 px-4 py-3 rounded-xl border text-sm mb-5 ${alertStyles[variant]}`}>
      {children}
    </div>
  );
}

/* ── Search Input ── */
export function SearchInput({ value, onChange, placeholder = "Search…" }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div className="relative">
      <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="pl-9 pr-4 py-2 text-sm border border-zinc-200 rounded-lg w-60 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white placeholder:text-zinc-400 transition-all"
      />
    </div>
  );
}

/* ── Table ── */
export function Table({ headers, children }: { headers: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-zinc-100">
            {headers.map((h) => (
              <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider bg-zinc-50/80 first:rounded-tl-lg last:rounded-tr-lg">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-50">{children}</tbody>
      </table>
    </div>
  );
}

export function Tr({ children }: { children: ReactNode }) {
  return <tr className="hover:bg-zinc-50/80 transition-colors">{children}</tr>;
}

export function Td({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <td className={`px-4 py-3.5 text-zinc-700 ${className}`}>{children}</td>;
}

/* ── Stat Card ── */
type StatColor = "blue" | "green" | "amber" | "indigo";
const statColors: Record<StatColor, { bg: string; icon: string; val: string }> = {
  blue:   { bg: "bg-blue-50",   icon: "text-blue-600",   val: "text-blue-700" },
  green:  { bg: "bg-emerald-50",icon: "text-emerald-600",val: "text-emerald-700" },
  amber:  { bg: "bg-amber-50",  icon: "text-amber-600",  val: "text-amber-700" },
  indigo: { bg: "bg-indigo-50", icon: "text-indigo-600", val: "text-indigo-700" },
};
export function StatCard({
  label, value, change, changeType = "neutral", icon, color = "blue",
}: {
  label: string; value: string | number; change: string;
  changeType?: "pos" | "neg" | "warn" | "neutral"; icon: ReactNode; color?: StatColor;
}) {
  const c = statColors[color];
  const changeColor = changeType === "pos" ? "text-emerald-600" : changeType === "neg" ? "text-red-500" : changeType === "warn" ? "text-amber-600" : "text-zinc-400";
  return (
    <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-5 relative overflow-hidden">
      <div className={`absolute top-0 right-0 w-20 h-20 ${c.bg} rounded-bl-[4rem] opacity-60`} />
      <div className={`relative w-9 h-9 ${c.bg} rounded-xl flex items-center justify-center ${c.icon} mb-4`}>
        {icon}
      </div>
      <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1">{label}</p>
      <p className={`text-3xl font-black tracking-tight ${c.val} mb-1`}>{value}</p>
      <p className={`text-xs font-medium ${changeColor}`}>{change}</p>
    </div>
  );
}

/* ── Progress Bar ── */
export function ProgressBar({ value, max, color = "blue" }: { value: number; max: number; color?: "blue" | "amber" | "red" | "green" }) {
  const pct = Math.min(100, (value / Math.max(max, 1)) * 100);
  const colors = { blue: "bg-blue-500", amber: "bg-amber-400", red: "bg-red-500", green: "bg-emerald-500" };
  const trackColors = { blue: "bg-blue-100", amber: "bg-amber-100", red: "bg-red-100", green: "bg-emerald-100" };
  return (
    <div className={`h-1.5 rounded-full ${trackColors[color]} overflow-hidden`}>
      <div className={`h-full rounded-full transition-all ${colors[color]}`} style={{ width: `${pct}%` }} />
    </div>
  );
}

/* ── Toggle ── */
export function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none ${checked ? "bg-blue-600" : "bg-zinc-200"}`}
    >
      <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${checked ? "translate-x-5" : "translate-x-0"}`} />
    </button>
  );
}

/* ── Confirm Modal ── */
export function ConfirmModal({ title, message, onConfirm, onClose, confirmLabel = "Delete", variant = "danger" }: {
  title: string; message: string; onConfirm: () => void; onClose: () => void;
  confirmLabel?: string; variant?: "danger" | "primary";
}) {
  return (
    <Modal title={title} onClose={onClose} footer={
      <>
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button variant={variant} onClick={onConfirm}>{confirmLabel}</Button>
      </>
    }>
      <p className="text-sm text-zinc-500">{message}</p>
    </Modal>
  );
}

/* ── Chart Tooltip ── */
export function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-zinc-100 rounded-xl shadow-lg px-3.5 py-2.5 text-sm">
      <p className="font-bold text-zinc-900 mb-1">{label}</p>
      {payload.map((e: any, i: number) => (
        <p key={i} style={{ color: e.color }} className="text-xs">{e.name}: <b>{e.value}</b></p>
      ))}
    </div>
  );
}
